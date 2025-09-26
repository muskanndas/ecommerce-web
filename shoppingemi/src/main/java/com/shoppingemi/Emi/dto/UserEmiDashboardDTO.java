package com.shoppingemi.Emi.dto;

import java.util.List;

public class UserEmiDashboardDTO {

    public static class EmiProductStatus {
        private Long emiPlanId;
        private Long orderItemId;
        private double totalAmount;
        private double remainingAmount;
        private int monthsPaid;
        private int monthsRemaining;
        private String status;
        private String timeLeft;
        private double lateFee;

        public Long getEmiPlanId() { return emiPlanId; }
        public void setEmiPlanId(Long emiPlanId) { this.emiPlanId = emiPlanId; }

        public Long getOrderItemId() { return orderItemId; }
        public void setOrderItemId(Long orderItemId) { this.orderItemId = orderItemId; }

        public double getTotalAmount() { return totalAmount; }
        public void setTotalAmount(double totalAmount) { this.totalAmount = totalAmount; }

        public double getRemainingAmount() { return remainingAmount; }
        public void setRemainingAmount(double remainingAmount) { this.remainingAmount = remainingAmount; }

        public int getMonthsPaid() { return monthsPaid; }
        public void setMonthsPaid(int monthsPaid) { this.monthsPaid = monthsPaid; }

        public int getMonthsRemaining() { return monthsRemaining; }
        public void setMonthsRemaining(int monthsRemaining) { this.monthsRemaining = monthsRemaining; }

        public String getStatus() { return status; }
        public void setStatus(String status) { this.status = status; }

        public String getTimeLeft() { return timeLeft; }
        public void setTimeLeft(String timeLeft) { this.timeLeft = timeLeft; }

        public double getLateFee() { return lateFee; }
        public void setLateFee(double lateFee) { this.lateFee = lateFee; }
    }

    private List<EmiProductStatus> emiProducts;
    private double totalRemainingAmount;
    private double totalCompletedAmount;
    private double totalLateFees;
    private long totalMonthsLeft;
    private long totalYearsLeft;

    public List<EmiProductStatus> getEmiProducts() { return emiProducts; }
    public void setEmiProducts(List<EmiProductStatus> emiProducts) { this.emiProducts = emiProducts; }

    public double getTotalRemainingAmount() { return totalRemainingAmount; }
    public void setTotalRemainingAmount(double totalRemainingAmount) { this.totalRemainingAmount = totalRemainingAmount; }

    public double getTotalCompletedAmount() { return totalCompletedAmount; }
    public void setTotalCompletedAmount(double totalCompletedAmount) { this.totalCompletedAmount = totalCompletedAmount; }

    public double getTotalLateFees() { return totalLateFees; }
    public void setTotalLateFees(double totalLateFees) { this.totalLateFees = totalLateFees; }

    public long getTotalMonthsLeft() { return totalMonthsLeft; }
    public void setTotalMonthsLeft(long totalMonthsLeft) { this.totalMonthsLeft = totalMonthsLeft; }

    public long getTotalYearsLeft() { return totalYearsLeft; }
    public void setTotalYearsLeft(long totalYearsLeft) { this.totalYearsLeft = totalYearsLeft; }
}
