package com.shoppingemi.Payment.dto;

import java.time.LocalDate;

public class PaymentResponseDTO {
    private Long paymentId;
    private Long userId;
    private Long orderId;
    private Long emiPlanId;
    private double amountPaid;
    private LocalDate paymentDate;
    private String paymentMode;
    private String status;

    // Getters & Setters
    public Long getPaymentId() { return paymentId; }
    public void setPaymentId(Long paymentId) { this.paymentId = paymentId; }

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

    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }
}
