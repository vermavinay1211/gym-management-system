package com.gymmanagement.gymbackend.service;

import com.gymmanagement.gymbackend.dto.RegisterRequest;
import com.gymmanagement.gymbackend.repository.UserRepository;
import com.gymmanagement.gymbackend.entity.User;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import com.gymmanagement.gymbackend.dto.LoginRequest;
import org.springframework.stereotype.Service;

@Service
public class AuthService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    // REGISTER
    public String register(
            RegisterRequest request
    ) {

        User user = new User();

        user.setName(request.getName());

        user.setEmail(request.getEmail());

        user.setPassword(
                passwordEncoder.encode(
                        request.getPassword()
                )
        );

        userRepository.save(user);

        return "User Registered Successfully ✅";
    }

    // LOGIN
    public String login(
            LoginRequest request
    ) {

        User user =
                userRepository.findByEmail(
                        request.getEmail()
                );

        if (user == null) {

            return "Invalid Credentials ❌";
        }

        boolean passwordMatch =
                passwordEncoder.matches(
                        request.getPassword(),
                        user.getPassword()
                );

        if (!passwordMatch) {

            return "Invalid Credentials ❌";
        }

        return "Login Successful ✅";
    }
}