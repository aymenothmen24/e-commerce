package com.ecommerce.controller;

import com.ecommerce.entity.Product;
import com.ecommerce.service.impl.ProductServiceImpl;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.http.*;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/products")
@RequiredArgsConstructor
public class ProductController {

    private final ProductServiceImpl productService;
    @GetMapping
    public ResponseEntity<List<Product>> getAll() {
        return ResponseEntity.ok(productService.getAll());
    }
    @GetMapping("/category/{categoryId}")
    public ResponseEntity<List<Product>> getByCategory(
            @PathVariable Long categoryId) {
        return ResponseEntity.ok(productService.getByCategory(categoryId));
    }
    @GetMapping("/{id}")
    public ResponseEntity<Product> getById(@PathVariable Long id) {
        return ResponseEntity.ok(productService.getById(id));
    }

    @PostMapping
    @PreAuthorize("hasAnyRole('ADMIN')")
    public ResponseEntity<Product> create(@RequestBody Map<String, Object> body) {
        Product product = productService.create(
            body.get("name").toString(),
            body.get("description") != null ? body.get("description").toString() : null,
            new BigDecimal(body.get("price").toString()),
            body.get("discountPrice") != null ? new BigDecimal(body.get("discountPrice").toString()) : null,
            Integer.parseInt(body.get("stock").toString()),
            Long.valueOf(body.get("categoryId").toString()),
            body.get("images") != null ? body.get("images").toString() : null
        );
        return ResponseEntity.status(HttpStatus.CREATED).body(product);
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN')")
    public ResponseEntity<Product> update(@PathVariable Long id, @RequestBody Map<String, Object> body) {
        Product product = productService.update(
            id,
            body.get("name").toString(),
            body.get("description") != null ? body.get("description").toString() : null,
            new BigDecimal(body.get("price").toString()),
            body.get("discountPrice") != null ? new BigDecimal(body.get("discountPrice").toString()) : null,
            Integer.parseInt(body.get("stock").toString()),
            Long.valueOf(body.get("categoryId").toString()),
            body.get("images") != null ? body.get("images").toString() : null
        );
        return ResponseEntity.ok(product);
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        productService.delete(id);
        return ResponseEntity.noContent().build();
    }
}
