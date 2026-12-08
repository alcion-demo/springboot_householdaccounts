package com.example.docker_compose_rest_spring_boot.user.config;

import com.example.docker_compose_rest_spring_boot.user.entity.User;
import com.example.docker_compose_rest_spring_boot.user.repository.UserRepository;

import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Profile;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

@Component
@Profile("dev")
public class TestUserSeeder implements CommandLineRunner {

    private final UserRepository userRepository;

    public TestUserSeeder(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    @Override
    @Transactional
    public void run(String... args) {

        String email = "test@example.com";

        if (userRepository.findByEmail(email).isPresent()) {
            System.out.println("テストユーザーは登録済みです");
            return;
        }

        User user = new User();
        user.setEmail(email);
        user.setPassword("temporary-password");
        user.setDisplayName("テストユーザー");

        userRepository.save(user);

        System.out.println("テストユーザーを登録しました");
    }
}
