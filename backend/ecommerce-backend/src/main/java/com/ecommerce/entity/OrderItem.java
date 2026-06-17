    package com.ecommerce.entity;

    import com.fasterxml.jackson.annotation.JsonIgnore;
    import com.fasterxml.jackson.annotation.JsonIgnoreProperties;

    import jakarta.persistence.*;
    import lombok.*;

    import java.math.BigDecimal;

    @Entity
    @Table(name = "order_items")
    @Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
    @JsonIgnoreProperties({"hibernateLazyInitializer", "handler"})
    public class OrderItem {

        @Id
        @GeneratedValue(strategy = GenerationType.IDENTITY)
        private Long id;

        @ManyToOne(fetch = FetchType.LAZY)
        @JoinColumn(name = "order_id", nullable = false)
        @JsonIgnore
        private Order order;

        @ManyToOne(fetch = FetchType.EAGER)
        @JoinColumn(name = "product_id", nullable = false)
        @JsonIgnoreProperties({"hibernateLazyInitializer", "handler", "category", "reviews", "cartItems"})
        private Product product;

        @Column(nullable = false)
        private Integer quantity;

        @Column(nullable = false, precision = 10, scale = 2)
        private BigDecimal priceAtOrder;

        public BigDecimal getSubtotal() {   
            return priceAtOrder.multiply(BigDecimal.valueOf(quantity));
        }
        public String getProductName() {
            return product != null ? product.getName() : null;
        }

        public Long getProductId() {
            return product != null ? product.getId() : null;
        }
        public String getProductImage() {
    return product != null ? product.getImages() : null;
}
    }
