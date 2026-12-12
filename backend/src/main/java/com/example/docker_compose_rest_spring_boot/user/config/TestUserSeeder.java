package com.example.docker_compose_rest_spring_boot.user.config;

import com.example.docker_compose_rest_spring_boot.user.entity.User;
import com.example.docker_compose_rest_spring_boot.user.repository.UserRepository;

import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Profile;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.security.crypto.password.PasswordEncoder;

@Component
@Profile("dev")
public class TestUserSeeder implements CommandLineRunner {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    public TestUserSeeder(
            UserRepository userRepository,
            PasswordEncoder passwordEncoder) {

        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Override
    @Transactional
    public void run(String... args) {

        String email = "test@example.com";

        User user = userRepository.findByEmail(email)
                .orElseGet(User::new);

        user.setEmail(email);
        user.setPassword(
                passwordEncoder.encode("temporary-password"));
        user.setDisplayName("テストユーザー");

        userRepository.save(user);

        System.out.println("テストユーザーを登録しました");
    }
}