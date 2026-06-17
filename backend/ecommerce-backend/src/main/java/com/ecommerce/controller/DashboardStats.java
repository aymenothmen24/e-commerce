package com.ecommerce.controller;

import java.math.BigDecimal;
import java.util.List;

public class DashboardStats {

    private long totalUsers;
    private long totalProducts;
    private long totalOrders;
    private long pendingOrders;
    private BigDecimal totalRevenue;
    private BigDecimal monthRevenue;
    private int lowStockProducts;
    private long deliveredOrders;
    private long cancelledOrders;
    // Nouvelles données pour les charts
    private List<String> revenueLabels;        // ["Jan", "Fév", ...]
    private List<BigDecimal> revenueData;      // chiffres d'affaires mensuels
    private long newClients;                   // clients ce mois
    private long returningClients;             // clients récurrents

    public DashboardStats() {}
    public long getDeliveredOrders() { return deliveredOrders; }
    public void setDeliveredOrders(long v) { this.deliveredOrders = v; }

    public long getCancelledOrders() { return cancelledOrders; }
    public void setCancelledOrders(long v) { this.cancelledOrders = v; }
    // ── getters / setters existants ──────────────────────────────
    public long getTotalUsers() { return totalUsers; }
    public void setTotalUsers(long v) { this.totalUsers = v; }

    public long getTotalProducts() { return totalProducts; }
    public void setTotalProducts(long v) { this.totalProducts = v; }

    public long getTotalOrders() { return totalOrders; }
    public void setTotalOrders(long v) { this.totalOrders = v; }

    public long getPendingOrders() { return pendingOrders; }
    public void setPendingOrders(long v) { this.pendingOrders = v; }

    public BigDecimal getTotalRevenue() { return totalRevenue; }
    public void setTotalRevenue(BigDecimal v) { this.totalRevenue = v; }

    public BigDecimal getMonthRevenue() { return monthRevenue; }
    public void setMonthRevenue(BigDecimal v) { this.monthRevenue = v; }

    public int getLowStockProducts() { return lowStockProducts; }
    public void setLowStockProducts(int v) { this.lowStockProducts = v; }

    // ── nouveaux getters / setters ───────────────────────────────
    public List<String> getRevenueLabels() { return revenueLabels; }
    public void setRevenueLabels(List<String> v) { this.revenueLabels = v; }

    public List<BigDecimal> getRevenueData() { return revenueData; }
    public void setRevenueData(List<BigDecimal> v) { this.revenueData = v; }

    public long getNewClients() { return newClients; }
    public void setNewClients(long v) { this.newClients = v; }

    public long getReturningClients() { return returningClients; }
    public void setReturningClients(long v) { this.returningClients = v; }
}