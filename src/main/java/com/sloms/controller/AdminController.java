package com.sloms.controller;

import com.sloms.model.User;
import com.sloms.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/admin")
public class AdminController {

    @Autowired
    private UserRepository userRepository;

    @GetMapping
    public ResponseEntity<User> getAdmin() {
        return ResponseEntity.of(userRepository.findByEmail("tej3066@gmail.com"));
    }

    @PutMapping
    public ResponseEntity<User> updateAdmin(@RequestBody User admin) {
        userRepository.save(admin);
        return ResponseEntity.ok(admin);
    }
}
