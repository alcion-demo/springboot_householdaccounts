package com.example.docker_compose_rest_spring_boot.user.repository;

import com.example.docker_compose_rest_spring_boot.user.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface UserRepository extends JpaRepository<User, Long> {

    Optional<User> findByEmail(String email);
}