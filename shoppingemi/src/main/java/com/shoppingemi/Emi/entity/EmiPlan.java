package com.shoppingemi.Emi.entity;

import jakarta.persistence.*;
import java.time.LocalDate;

@Entity
@Table(name = "emiplans")
public class EmiPlan {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private Long userId;
    private Long orderItemId;
    private int durationMonths;
    private double monthlyInstallment;
    private int monthsPaid = 0;
    private String status = "ACTIVE";

    private LocalDate startDate;
    private LocalDate dueDate;
    private double lateFeePerMonth = 100;

    // ======= Getters & Setters =======
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public Long getUserId() { return userId; }
    public void setUserId(Long userId) { this.userId = userId; }

    public Long getOrderItemId() { return orderItemId; }
    public void setOrderItemId(Long orderItemId) { this.orderItemId = orderItemId; }

    public int getDurationMonths() { return durationMonths; }
    public void setDurationMonths(int durationMonths) { this.durationMonths = durationMonths; }

    public double getMonthlyInstallment() { return monthlyInstallment; }
    public void setMonthlyInstallment(double monthlyInstallment) { this.monthlyInstallment = monthlyInstallment; }

    public int getMonthsPaid() { return monthsPaid; }
    public void setMonthsPaid(int monthsPaid) { this.monthsPaid = monthsPaid; }

    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }

    public LocalDate getStartDate() { return startDate; }
    public void setStartDate(LocalDate startDate) { this.startDate = startDate; }

    public LocalDate getDueDate() { return dueDate; }
    public void setDueDate(LocalDate dueDate) { this.dueDate = dueDate; }

    public double getLateFeePerMonth() { return lateFeePerMonth; }
    public void setLateFeePerMonth(double lateFeePerMonth) { this.lateFeePerMonth = lateFeePerMonth; }

    // ======= Helper Methods =======

    public double getRemainingAmount() {
        return Math.max((durationMonths - monthsPaid) * monthlyInstallment, 0);
    }

    public int getMonthsRemaining() {
        return Math.max(durationMonths - monthsPaid, 0);
    }

    public double getTotalAmount() {
        return durationMonths * monthlyInstallment;
    }

    public void updateStatus() {
        if (monthsPaid >= durationMonths) {
            status = "COMPLETED";
        } else {
            status = "ACTIVE";
        }
    }

    public double calculateLateFee(LocalDate currentDate) {
        if (dueDate == null || status.equals("COMPLETED")) return 0;
        long overdueMonths = java.time.temporal.ChronoUnit.MONTHS.between(dueDate, currentDate);
        return overdueMonths > 0 ? overdueMonths * lateFeePerMonth : 0;
    }

    public String getTimeLeft(LocalDate currentDate) {
        if (status.equals("COMPLETED")) return "0 months left";
        long totalMonthsLeft = getMonthsRemaining();
        long years = totalMonthsLeft / 12;
        long months = totalMonthsLeft % 12;
        return years + " years, " + months + " months left";
    }
}
