package com.example.docker_compose_rest_spring_boot.receipt.repository;

import com.example.docker_compose_rest_spring_boot.receipt.entity.Receipt;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface ReceiptRepository
        extends JpaRepository<Receipt, Long> {
}