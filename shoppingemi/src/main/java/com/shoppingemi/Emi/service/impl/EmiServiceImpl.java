package com.shoppingemi.Emi.service.impl;

import com.shoppingemi.Emi.dto.EmiResponseDTO;
import com.shoppingemi.Emi.dto.UserEmiDashboardDTO;
import com.shoppingemi.Emi.entity.EmiPlan;
import com.shoppingemi.Emi.repository.EmiRepository;
import com.shoppingemi.Emi.service.EmiService;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class EmiServiceImpl implements EmiService {

    private final EmiRepository emiRepository;

    public EmiServiceImpl(EmiRepository emiRepository) {
        this.emiRepository = emiRepository;
    }

    @Override
    public List<EmiResponseDTO> getEmiPlansByUser(Long userId) {
        LocalDate today = LocalDate.now();
        List<EmiPlan> emiPlans = emiRepository.findAllByUserId(userId);
        emiPlans.forEach(EmiPlan::updateStatus);

        return emiPlans.stream().map(emi -> {
            EmiResponseDTO dto = new EmiResponseDTO();
            dto.setEmiPlanId(emi.getId());
            dto.setOrderItemId(emi.getOrderItemId());
            dto.setDurationMonths(emi.getDurationMonths());
            dto.setMonthsPaid(emi.getMonthsPaid());
            dto.setMonthsRemaining(emi.getMonthsRemaining());
            dto.setMonthlyInstallment(emi.getMonthlyInstallment());
            dto.setTotalAmount(emi.getTotalAmount());
            dto.setRemainingAmount(emi.getRemainingAmount());
            dto.setStatus(emi.getStatus());
            dto.setTimeLeft(emi.getTimeLeft(today));
            dto.setLateFee(emi.calculateLateFee(today));
            return dto;
        }).collect(Collectors.toList());
    }

    @Override
    public UserEmiDashboardDTO getUserEmiDashboard(Long userId) {
        LocalDate today = LocalDate.now();
        List<EmiPlan> emiPlans = emiRepository.findAllByUserId(userId);
        emiPlans.forEach(EmiPlan::updateStatus);

        List<UserEmiDashboardDTO.EmiProductStatus> productStatuses = emiPlans.stream().map(emi -> {
            UserEmiDashboardDTO.EmiProductStatus status = new UserEmiDashboardDTO.EmiProductStatus();
            status.setEmiPlanId(emi.getId());
            status.setOrderItemId(emi.getOrderItemId());
            status.setTotalAmount(emi.getTotalAmount());
            status.setRemainingAmount(emi.getRemainingAmount());
            status.setMonthsPaid(emi.getMonthsPaid());
            status.setMonthsRemaining(emi.getMonthsRemaining());
            status.setStatus(emi.getStatus());
            status.setTimeLeft(emi.getTimeLeft(today));
            status.setLateFee(emi.calculateLateFee(today));
            return status;
        }).collect(Collectors.toList());

        UserEmiDashboardDTO dashboard = new UserEmiDashboardDTO();
        dashboard.setEmiProducts(productStatuses);
        dashboard.setTotalRemainingAmount(productStatuses.stream().mapToDouble(UserEmiDashboardDTO.EmiProductStatus::getRemainingAmount).sum());
        dashboard.setTotalCompletedAmount(productStatuses.stream()
                .filter(p -> p.getStatus().equals("COMPLETED"))
                .mapToDouble(UserEmiDashboardDTO.EmiProductStatus::getTotalAmount)
                .sum());
        dashboard.setTotalLateFees(productStatuses.stream().mapToDouble(UserEmiDashboardDTO.EmiProductStatus::getLateFee).sum());
        long totalMonthsLeft = productStatuses.stream().mapToLong(UserEmiDashboardDTO.EmiProductStatus::getMonthsRemaining).sum();
        dashboard.setTotalMonthsLeft(totalMonthsLeft);
        dashboard.setTotalYearsLeft(totalMonthsLeft / 12);

        return dashboard;
    }
}
