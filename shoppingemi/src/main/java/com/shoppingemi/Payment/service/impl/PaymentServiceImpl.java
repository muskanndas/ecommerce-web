package com.shoppingemi.Payment.service.impl;


import com.shoppingemi.Payment.dto.PaymentRequestDTO;
import com.shoppingemi.Payment.dto.PaymentResponseDTO;
import com.shoppingemi.Payment.entity.Payment;
import com.shoppingemi.Payment.repository.PaymentRepository;
import com.shoppingemi.Payment.service.PaymentService;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class PaymentServiceImpl implements PaymentService {

    private final PaymentRepository paymentRepository;

    public PaymentServiceImpl(PaymentRepository paymentRepository) {
        this.paymentRepository = paymentRepository;
    }

    @Override
    public PaymentResponseDTO makePayment(PaymentRequestDTO request) {
        Payment payment = new Payment();
        payment.setUserId(request.getUserId());
        payment.setOrderId(request.getOrderId());
        payment.setEmiPlanId(request.getEmiPlanId());
        payment.setAmountPaid(request.getAmountPaid());
        payment.setPaymentDate(request.getPaymentDate());
        payment.setPaymentMode(request.getPaymentMode());
        payment.setStatus("COMPLETED");

        Payment saved = paymentRepository.save(payment);

        PaymentResponseDTO dto = new PaymentResponseDTO();
        dto.setPaymentId(saved.getId());
        dto.setUserId(saved.getUserId());
        dto.setOrderId(saved.getOrderId());
        dto.setEmiPlanId(saved.getEmiPlanId());
        dto.setAmountPaid(saved.getAmountPaid());
        dto.setPaymentDate(saved.getPaymentDate());
        dto.setPaymentMode(saved.getPaymentMode());
        dto.setStatus(saved.getStatus());

        return dto;
    }

    @Override
    public List<PaymentResponseDTO> getPaymentsByUser(Long userId) {
        return paymentRepository.findByUserId(userId)
                .stream()
                .map(this::mapToDTO)
                .collect(Collectors.toList());
    }

    @Override
    public List<PaymentResponseDTO> getPaymentsByOrder(Long orderId) {
        return paymentRepository.findByOrderId(orderId)
                .stream()
                .map(this::mapToDTO)
                .collect(Collectors.toList());
    }

    @Override
    public List<PaymentResponseDTO> getPaymentsByEmi(Long emiPlanId) {
        return paymentRepository.findByEmiPlanId(emiPlanId)
                .stream()
                .map(this::mapToDTO)
                .collect(Collectors.toList());
    }

    private PaymentResponseDTO mapToDTO(Payment payment) {
        PaymentResponseDTO dto = new PaymentResponseDTO();
        dto.setPaymentId(payment.getId());
        dto.setUserId(payment.getUserId());
        dto.setOrderId(payment.getOrderId());
        dto.setEmiPlanId(payment.getEmiPlanId());
        dto.setAmountPaid(payment.getAmountPaid());
        dto.setPaymentDate(payment.getPaymentDate());
        dto.setPaymentMode(payment.getPaymentMode());
        dto.setStatus(payment.getStatus());
        return dto;
    }
}

