package com.example.docker_compose_rest_spring_boot.user.service;

import com.example.docker_compose_rest_spring_boot.user.dto.UserRequest;
import com.example.docker_compose_rest_spring_boot.user.dto.UserResponse;
import com.example.docker_compose_rest_spring_boot.user.entity.User;
import com.example.docker_compose_rest_spring_boot.user.repository.UserRepository;

import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class UserService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    public UserService(
            UserRepository userRepository,
            PasswordEncoder passwordEncoder) {

        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Transactional
    public UserResponse createUser(UserRequest request) {

        User user = new User();

        user.setEmail(request.getEmail());
        user.setPassword(
                passwordEncoder.encode(request.getPassword()));
        user.setDisplayName(request.getDisplayName());

        User savedUser = userRepository.save(user);

        return new UserResponse(
                savedUser.getId(),
                savedUser.getEmail(),
                savedUser.getDisplayName());
    }
}
