package com.example.docker_compose_rest_spring_boot.receipt.repository;

import com.example.docker_compose_rest_spring_boot.receipt.entity.Receipt;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.util.Optional;

@Repository
public interface ReceiptRepository
        extends JpaRepository<Receipt, Long> {
    List<Receipt> findByUserId(Long userId);

    Optional<Receipt> findReceiptByIdAndUserId(Long id, Long userId);
}