package com.example.docker_compose_rest_spring_boot.categories.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.docker_compose_rest_spring_boot.categories.entity.Category;

public interface CategoryRepository extends JpaRepository<Category, Long> {
}