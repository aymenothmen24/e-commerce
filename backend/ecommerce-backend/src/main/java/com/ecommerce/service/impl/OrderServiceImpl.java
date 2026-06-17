package com.ecommerce.service.impl;

import com.ecommerce.entity.*;
import com.ecommerce.enums.*;
import com.ecommerce.exception.*;
import com.ecommerce.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.*;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class OrderServiceImpl {

    private final OrderRepository orderRepository;
    private final CartRepository cartRepository;
    private final UserRepository userRepository;

    @Transactional
    public Order checkout(Long userId, Long shippingAddressId, String couponCode,
                          PaymentMethod paymentMethod, String notes,String address) {
        Cart cart = cartRepository.findByUserId(userId)
            .orElseThrow(() -> new BadRequestException("Panier vide ou introuvable"));
        if (cart.getItems().isEmpty()) throw new BadRequestException("Le panier est vide");



        BigDecimal subtotal = cart.getTotalPrice();
        BigDecimal discount = BigDecimal.ZERO;


        BigDecimal shipping = BigDecimal.valueOf(7.0);
        BigDecimal total = subtotal.subtract(discount).add(shipping);
        

        Order order = new Order();
        order.setUser(userRepository.findById(userId).orElseThrow());
        order.setSubtotal(subtotal);
        order.setDiscountAmount(discount);
        order.setShippingCost(shipping);
        order.setTotalAmount(total);
        order.setShippingAddress(address);
        order.setStatus(OrderStatus.PENDING);
        order.setNotes(notes);

        List<OrderItem> orderItems = cart.getItems().stream().map(ci -> {
            ci.getProduct().setStock(ci.getProduct().getStock() - ci.getQuantity());
            OrderItem oi = new OrderItem();
            oi.setOrder(order);
            oi.setProduct(ci.getProduct());
            oi.setQuantity(ci.getQuantity());
            oi.setPriceAtOrder(ci.getUnitPrice());
            return oi;
        }).collect(Collectors.toList());
        order.setItems(orderItems);

        Payment payment = new Payment();
        payment.setOrder(order);
        payment.setMethod(paymentMethod);
        payment.setAmount(total);
        payment.setStatus(PaymentStatus.PENDING);
        order.setPayment(payment);

        Order saved = orderRepository.save(order);
        cart.getItems().clear();
        cartRepository.save(cart);

        return saved;
    }

    public List<Order> getUserOrders(Long userId) {
        return orderRepository.findByUserId(userId);
    }

    public Order getByNumber(String orderNumber) {
        return orderRepository.findByOrderNumber(orderNumber)
            .orElseThrow(() -> new ResourceNotFoundException("Commande introuvable : " + orderNumber));
    }

    @Transactional
    public Order updateStatus(Long id, OrderStatus status) {
        Order order = orderRepository.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("Commande", id));
        order.setStatus(status);
        if (status == OrderStatus.DELIVERED && order.getPayment() != null)
            order.getPayment().setStatus(PaymentStatus.COMPLETED);
        return orderRepository.save(order);
    }
    public List<Order> getAllOrders() {
    List<Order> orders = orderRepository.findAll();
    // ✅ forcer l'initialisation des items
    return orders;
}
public Order getById(Long id) {
    Order order = orderRepository.findById(id)
        .orElseThrow(() -> new ResourceNotFoundException("Commande", id));
    order.getItems().size(); // force lazy load
    return order;
}
}
