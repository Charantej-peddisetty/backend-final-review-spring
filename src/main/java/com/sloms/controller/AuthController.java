package com.sloms.controller;

import com.sloms.model.Student;
import com.sloms.model.User;
import com.sloms.repository.StudentRepository;
import com.sloms.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Optional;

@RestController
@RequestMapping("/api")
public class AuthController {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private StudentRepository studentRepository;

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody LoginRequest request) {
        // Check admin
        Optional<User> admin = userRepository.findByEmail(request.getEmail());
        if (admin.isPresent() && admin.get().getPassword().equals(request.getPassword())) {
            return ResponseEntity.ok(new LoginResponse(true, admin.get(), "Login successful"));
        }

        // Check student
        Optional<Student> student = studentRepository.findByEmail(request.getEmail());
        if (student.isPresent() && student.get().getPassword().equals(request.getPassword())) {
            return ResponseEntity.ok(new LoginResponse(true, student.get(), "Login successful"));
        }

        return ResponseEntity.status(401).body(new LoginResponse(false, null, "Invalid credentials"));
    }

    public static class LoginRequest {
        private String email;
        private String password;
        public String getEmail() { return email; }
        public void setEmail(String email) { this.email = email; }
        public String getPassword() { return password; }
        public void setPassword(String password) { this.password = password; }
    }

    public static class LoginResponse {
        private boolean success;
        private Object user;
        private String message;
        public LoginResponse(boolean success, Object user, String message) {
            this.success = success;
            this.user = user;
            this.message = message;
        }
        public boolean isSuccess() { return success; }
        public void setSuccess(boolean success) { this.success = success; }
        public Object getUser() { return user; }
        public void setUser(Object user) { this.user = user; }
        public String getMessage() { return message; }
        public void setMessage(String message) { this.message = message; }
    }
}
