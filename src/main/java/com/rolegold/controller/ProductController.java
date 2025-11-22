package com.rolegold.controller;

import com.rolegold.model.Product;
import com.rolegold.repository.ProductRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/products")
public class ProductController {
    @Autowired private ProductRepository repo;

    @GetMapping
    public List<Product> list() { return repo.findAll(); }

    @PostMapping("/add")
    @PreAuthorize("hasAuthority('ROLE_ADMIN')")
    public ResponseEntity<?> add(@RequestBody Product p) {
        Product saved = repo.save(p);
        return ResponseEntity.ok(saved);
    }
}
