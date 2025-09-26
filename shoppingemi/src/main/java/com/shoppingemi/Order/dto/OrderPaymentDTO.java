package com.shoppingemi.Order.dto;

import java.time.LocalDate;

public class OrderPaymentDTO {
    private String paymentType; // FULL or EMI
    private int durationMonths;  // EMI duration if EMI chosen
    private LocalDate startDate; // EMI start date
    private double lateFeePerMonth;

    public String getPaymentType() { return paymentType; }
    public void setPaymentType(String paymentType) { this.paymentType = paymentType; }
    public int getDurationMonths() { return durationMonths; }
    public void setDurationMonths(int durationMonths) { this.durationMonths = durationMonths; }
    public LocalDate getStartDate() { return startDate; }
    public void setStartDate(LocalDate startDate) { this.startDate = startDate; }
    public double getLateFeePerMonth() { return lateFeePerMonth; }
    public void setLateFeePerMonth(double lateFeePerMonth) { this.lateFeePerMonth = lateFeePerMonth; }
}

