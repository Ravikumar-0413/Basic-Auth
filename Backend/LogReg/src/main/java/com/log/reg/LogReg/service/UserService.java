package com.log.reg.LogReg.service;

import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import com.log.reg.LogReg.model.UserEntity;
import com.log.reg.LogReg.repository.UserRepository;

@Service
public class UserService {
	private final UserRepository userRepository;
	 private final PasswordEncoder passwordEncoder;

	    public UserService(UserRepository userRepository,
	                       PasswordEncoder passwordEncoder) {
	        this.userRepository = userRepository;
	        this.passwordEncoder = passwordEncoder;
	    }
	    public String register(String username, String email, String password) {

	        if (userRepository.findByEmail(email).isPresent()) {
	            throw new IllegalArgumentException("Email already exists");
	        }

	        String hashedPassword = passwordEncoder.encode(password);

	        UserEntity user = new UserEntity();
	        user.setUsername(username);
	        user.setEmail(email);
	        user.setPassword(hashedPassword);

	        userRepository.save(user);

	        return "User Registered Successfully";
	    }

	    public String login(String email, String password) {

	        UserEntity user = userRepository.findByEmail(email)
	                .orElseThrow(() -> new IllegalArgumentException("User not found"));

	        if (!passwordEncoder.matches(password, user.getPassword())) {
	            throw new IllegalArgumentException("Invalid Password");
	        }

	        return "Login Successful";
	    }
}
