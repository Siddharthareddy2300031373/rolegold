package com.rolegold.controller;

import com.rolegold.model.*;
import com.rolegold.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;

@RestController
@RequestMapping("/api/orders")
public class OrderController {

    @Autowired
    private OrderRepository orderRepository;
    @Autowired
    private ProductRepository productRepository;
    @Autowired
    private UserRepository userRepository;

    public static class CreateOrderRequest {
        public Long productId;
    }

    @PostMapping("/create")
    public ResponseEntity<?> create(@RequestBody CreateOrderRequest req, Authentication auth) {
        String username = auth.getName();
        User user = userRepository.findByUsername(username)
                .orElseThrow();

        Product product = productRepository.findById(req.productId)
                .orElseThrow();

        OrderEntity o = new OrderEntity();
        o.setUser(user);
        o.setProduct(product);
        o.setPrice(product.getPrice()); // FIXED
        o.setOrderStatus("NEW");
        o.setPaymentStatus("PENDING");
        o.setCreatedAt(LocalDateTime.now());

        OrderEntity saved = orderRepository.save(o);
        return ResponseEntity.ok(saved);
    }

    @GetMapping("/my")
    public List<OrderEntity> myOrders(Authentication auth) {
        User user = userRepository.findByUsername(auth.getName())
                .orElseThrow();
        return orderRepository.findByUserId(user.getId());
    }
}
