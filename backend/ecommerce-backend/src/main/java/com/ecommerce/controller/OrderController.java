package com.ecommerce.controller;

import com.ecommerce.entity.Order;
import com.ecommerce.enums.OrderStatus;
import com.ecommerce.enums.PaymentMethod;
import com.ecommerce.repository.UserRepository;
import com.ecommerce.service.impl.OrderServiceImpl;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.http.*;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/orders")
@RequiredArgsConstructor
public class OrderController {

    private final OrderServiceImpl orderService;
    private final UserRepository userRepository;

    @PostMapping("/checkout")
public ResponseEntity<Order> checkout(@AuthenticationPrincipal UserDetails ud,
                                       @RequestBody Map<String, Object> body) {

    // ✅ vérification des champs obligatoires
    if (body.get("paymentMethod") == null) {
        return ResponseEntity.badRequest().build();
    }

    PaymentMethod paymentMethod = PaymentMethod.valueOf(body.get("paymentMethod").toString());
    String couponCode = body.get("couponCode") != null ? body.get("couponCode").toString() : null;
    String notes = body.get("notes") != null ? body.get("notes").toString() : null;

    // ✅ shippingAddress peut être un objet ou une string
    String address = "";
    Object shippingAddr = body.get("shippingAddress");
    if (shippingAddr instanceof Map) {
        Map<String, String> addr = (Map<String, String>) shippingAddr;
        String street  = addr.getOrDefault("street", "");
        String city    = addr.getOrDefault("city", "");
        String zipCode = addr.getOrDefault("zipCode", "");
        String country = addr.getOrDefault("country", "");
        address = street + ", " + city + " " + zipCode + ", " + country;
    } else if (shippingAddr != null) {
        address = shippingAddr.toString();
    }

    return ResponseEntity.status(HttpStatus.CREATED)
        .body(orderService.checkout(getUserId(ud), null, couponCode, paymentMethod, notes, address));
}

    @GetMapping("/my")
    public ResponseEntity<List<Order>> myOrders(
            @AuthenticationPrincipal UserDetails ud) {
        return ResponseEntity.ok(orderService.getUserOrders(getUserId(ud)));
    }

    @GetMapping("/{orderNumber}")
    public ResponseEntity<Order> getByNumber(@PathVariable String orderNumber) {
        return ResponseEntity.ok(orderService.getByNumber(orderNumber));
    }

    @PutMapping("/{id}/status")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Order> updateStatus(@PathVariable Long id,
                                               @RequestParam OrderStatus status) {
        return ResponseEntity.ok(orderService.updateStatus(id, status));
    }

    private Long getUserId(UserDetails ud) {
        return userRepository.findByEmail(ud.getUsername()).orElseThrow().getId();
    }
    @GetMapping("/all")
@PreAuthorize("hasRole('ADMIN')")
public ResponseEntity<List<Order>> getAllOrders() {
    return ResponseEntity.ok(orderService.getAllOrders());
}
@GetMapping("/id/{id}")
@PreAuthorize("hasRole('ADMIN')")
public ResponseEntity<Order> getById(@PathVariable Long id) {
    return ResponseEntity.ok(orderService.getById(id));
}
}
