package com.shoppingemi.Order.dto;

import com.shoppingemi.Order.dto.OrderItemRequestDTO;

import java.time.LocalDate;
import java.util.List;

public class OrderRequestDTO {
    private Long userId;
    private String paymentType; // FULL or EMI
    private int durationMonths; // Only for EMI
    private LocalDate emiStartDate; // Only for EMI
    private double lateFeePerMonth = 100; // EMI late fee
    private List<OrderItemRequestDTO> items;

    public Long getUserId() { return userId; }
    public void setUserId(Long userId) { this.userId = userId; }

    public String getPaymentType() { return paymentType; }
    public void setPaymentType(String paymentType) { this.paymentType = paymentType; }

    public int getDurationMonths() { return durationMonths; }
    public void setDurationMonths(int durationMonths) { this.durationMonths = durationMonths; }

    public LocalDate getEmiStartDate() { return emiStartDate; }
    public void setEmiStartDate(LocalDate emiStartDate) { this.emiStartDate = emiStartDate; }

    public double getLateFeePerMonth() { return lateFeePerMonth; }
    public void setLateFeePerMonth(double lateFeePerMonth) { this.lateFeePerMonth = lateFeePerMonth; }

    public List<OrderItemRequestDTO> getItems() { return items; }
    public void setItems(List<OrderItemRequestDTO> items) { this.items = items; }
}
