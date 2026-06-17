package com.ecommerce.service.impl;

import com.ecommerce.entity.*;
import com.ecommerce.enums.CartStatus;
import com.ecommerce.exception.*;
import com.ecommerce.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class CartServiceImpl {

    private final CartRepository cartRepository;
    private final CartItemRepository cartItemRepository;
    private final ProductRepository productRepository;
    private final UserRepository userRepository;

    public Cart getCart(Long userId) {
        return getOrCreateCart(userId);
    }

@Transactional
public Cart addItem(Long userId, Long productId, int quantity) {
    Cart cart = getOrCreateCart(userId);
    Product product = productRepository.findById(productId)
        .orElseThrow(() -> new ResourceNotFoundException("Produit", productId));

    if (product.getStock() < quantity) {
        throw new BadRequestException("Stock insuffisant : " + product.getStock() + " disponible(s)");
    }

    cart.getItems().stream()
        .filter(i -> i.getProduct().getId().equals(productId))
        .findFirst()
        .ifPresentOrElse(
            existing -> {
                // ✅ on remplace la quantité au lieu d'additionner
                int newQty = existing.getQuantity() + quantity;
                if (newQty > product.getStock()) {
                    // ✅ on met le max disponible au lieu de lever une exception
                    existing.setQuantity(product.getStock());
                } else {
                    existing.setQuantity(newQty);
                }
                cartItemRepository.save(existing);
            },
            () -> {
                CartItem item = new CartItem();
                item.setCart(cart);
                item.setProduct(product);
                item.setQuantity(quantity);
                item.setUnitPrice(product.getEffectivePrice());
                cart.getItems().add(item);
                cartItemRepository.save(item);
            }
        );

    return cartRepository.save(cart);
}
    @Transactional
    public Cart updateItem(Long userId, Long itemId, Integer quantity) {
        Cart cart = getOrCreateCart(userId);
        CartItem item = cartItemRepository.findById(itemId)
            .orElseThrow(() -> new ResourceNotFoundException("Article panier", itemId));

        if (!item.getCart().getId().equals(cart.getId())) {
            throw new BadRequestException("Article non trouvé dans votre panier");
        }

        if (quantity <= 0) {
            cart.getItems().remove(item);
            cartItemRepository.delete(item);
        } else {
            if (quantity > item.getProduct().getStock()) {
                throw new BadRequestException("Stock insuffisant");
            }
            item.setQuantity(quantity);
            cartItemRepository.save(item);
        }

        return cartRepository.save(cart);
    }

    @Transactional
    public Cart removeItem(Long userId, Long itemId) {
        return updateItem(userId, itemId, 0);
    }

    @Transactional
    public void clearCart(Long userId) {
        Cart cart = getOrCreateCart(userId);
        cart.getItems().clear();
        cartRepository.save(cart);
    }

   private Cart getOrCreateCart(Long userId) {
    // ✅ cherche un panier ACTIVE existant
    return cartRepository.findByUserId(userId)
        .orElseGet(() -> {
            User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("Utilisateur", userId));

            // ✅ supprime l'ancien panier CHECKED_OUT s'il existe
            cartRepository.findByUserId(userId).ifPresent(cartRepository::delete);

            Cart cart = new Cart();
            cart.setUser(user);
            cart.setStatus(CartStatus.ACTIVE);
            return cartRepository.save(cart);
        });
}
}
