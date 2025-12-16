package com.machine_test.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import com.machine_test.entity.UserEntity;
import com.machine_test.security.JwtUtil;

@RestController
@RequestMapping("/api/auth")
public class AuthController {
	 @Autowired
	    private com.machine_test.repository.UserRepository userRepo;

	    @Autowired
	    private PasswordEncoder passwordEncoder;

	    @Autowired
	    private JwtUtil jwtUtil;

	    @PostMapping("/register")
	    public String register(@RequestBody UserEntity user) {
	        user.setPassword(passwordEncoder.encode(user.getPassword()));
	        userRepo.save(user);
	        return "User registered successfully";
	    }

	    @PostMapping("/login")
	    public String login(@RequestBody UserEntity req) {
	    	UserEntity user = userRepo.findByEmail(req.getEmail())
	                .orElseThrow(() -> new RuntimeException("User not found"));

	        if (!passwordEncoder.matches(req.getPassword(), user.getPassword())) {
	            throw new RuntimeException("Invalid credentials");
	        }

	        return jwtUtil.generateToken(user.getEmail());
	    }
}
