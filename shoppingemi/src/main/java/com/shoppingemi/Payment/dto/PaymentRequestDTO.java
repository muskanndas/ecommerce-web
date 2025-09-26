package com.shoppingemi.Payment.dto;

import java.time.LocalDate;

public class PaymentRequestDTO {
    private Long userId;
    private Long orderId;
    private Long emiPlanId; // nullable if full payment
    private double amountPaid;
    private LocalDate paymentDate;
    private String paymentMode; // CASH, CARD, ONLINE

    // Getters & Setters
    public Long getUserId() { return userId; }
    public void setUserId(Long userId) { this.userId = userId; }

    public Long getOrderId() { return orderId; }
    public void setOrderId(Long orderId) { this.orderId = orderId; }

    public Long getEmiPlanId() { return emiPlanId; }
    public void setEmiPlanId(Long emiPlanId) { this.emiPlanId = emiPlanId; }

    public double getAmountPaid() { return amountPaid; }
    public void setAmountPaid(double amountPaid) { this.amountPaid = amountPaid; }

    public LocalDate getPaymentDate() { return paymentDate; }
    public void setPaymentDate(LocalDate paymentDate) { this.paymentDate = paymentDate; }

    public String getPaymentMode() { return paymentMode; }
    public void setPaymentMode(String paymentMode) { this.paymentMode = paymentMode; }
}

