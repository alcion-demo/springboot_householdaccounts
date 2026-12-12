package com.example.docker_compose_rest_spring_boot.categories.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.example.docker_compose_rest_spring_boot.categories.entity.Category;
import com.example.docker_compose_rest_spring_boot.categories.repository.CategoryRepository;

@Service
public class CategoryService {

    private final CategoryRepository categoryRepository;

    public CategoryService(CategoryRepository categoryRepository) {
        this.categoryRepository = categoryRepository;
    }

    public List<Category> getCategories() {
        return categoryRepository.findAll();
    }
}