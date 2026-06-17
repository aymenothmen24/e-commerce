package com.ecommerce.controller;

import com.ecommerce.entity.Order;
import com.ecommerce.enums.OrderStatus;
import com.ecommerce.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.time.*;
import java.util.List;

@RestController
@RequestMapping("/api/admin")
@PreAuthorize("hasRole('ADMIN')")
@RequiredArgsConstructor
public class AdminController {

    private final UserRepository userRepository;
    private final ProductRepository productRepository;
    private final OrderRepository orderRepository;

    @GetMapping("/dashboard")
public ResponseEntity<DashboardStats> getDashboard() {
    LocalDateTime now = LocalDateTime.now();
    LocalDateTime monthStart = now.withDayOfMonth(1).withHour(0).withMinute(0).withSecond(0);
    LocalDateTime yearStart  = now.withDayOfYear(1).withHour(0).withMinute(0).withSecond(0);

    List<Order> nonCancelledOrders = orderRepository.findByStatusNot(OrderStatus.CANCELLED);

    // ── Revenue total & mois ────────────────────────────────────
    BigDecimal totalRevenue = BigDecimal.ZERO;
    BigDecimal monthRevenue = BigDecimal.ZERO;

    // ── Revenue par mois (12 derniers mois) ─────────────────────
    BigDecimal[] monthly = new BigDecimal[12];
    for (int i = 0; i < 12; i++) monthly[i] = BigDecimal.ZERO;

    for (Order order : nonCancelledOrders) {
        totalRevenue = totalRevenue.add(order.getTotalAmount());
        if (order.getCreatedAt() != null && order.getCreatedAt().isAfter(monthStart))
            monthRevenue = monthRevenue.add(order.getTotalAmount());
        if (order.getCreatedAt() != null && order.getCreatedAt().isAfter(yearStart)) {
            int m = order.getCreatedAt().getMonthValue() - 1; // 0-based
            monthly[m] = monthly[m].add(order.getTotalAmount());
        }
    }

    List<String>     revenueLabels = List.of("Jan","Fév","Mar","Avr","Mai","Juin","Juil","Aoû","Sep","Oct","Nov","Déc");
    List<BigDecimal> revenueData   = List.of(monthly);

    // ── Clients nouveau vs récurrents ───────────────────────────
    long newClients       = userRepository.countByCreatedAtAfter(monthStart);
    long returningClients = userRepository.count() - newClients;

    DashboardStats stats = new DashboardStats();
    stats.setDeliveredOrders(orderRepository.countByStatus(OrderStatus.DELIVERED));
    stats.setCancelledOrders(orderRepository.countByStatus(OrderStatus.CANCELLED));
    stats.setTotalUsers(userRepository.count());
    stats.setTotalProducts(productRepository.count());
    stats.setTotalOrders(orderRepository.count());
    stats.setPendingOrders(orderRepository.countByStatus(OrderStatus.PENDING));
    stats.setTotalRevenue(totalRevenue);
    stats.setMonthRevenue(monthRevenue);
    stats.setLowStockProducts(productRepository.findByStockLessThanEqual(5).size());
    stats.setRevenueLabels(revenueLabels);
    stats.setRevenueData(revenueData);
    stats.setNewClients(newClients);
    stats.setReturningClients(returningClients);

    return ResponseEntity.ok(stats);
}
}
