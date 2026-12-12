package com.example.docker_compose_rest_spring_boot.receipt.controller;

import com.example.docker_compose_rest_spring_boot.receipt.dto.ReceiptRequest;
import com.example.docker_compose_rest_spring_boot.receipt.entity.Receipt;
import com.example.docker_compose_rest_spring_boot.receipt.service.ReceiptService;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import com.example.docker_compose_rest_spring_boot.receipt.dto.ReceiptResponse;
import java.util.List;

import com.example.docker_compose_rest_spring_boot.user.entity.CustomUserDetails;
import org.springframework.security.core.annotation.AuthenticationPrincipal;

@RestController
@RequestMapping("/api/receipts")
public class ReceiptController {

    private final ReceiptService receiptService;

    public ReceiptController(ReceiptService receiptService) {
        this.receiptService = receiptService;
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Receipt createReceipt(
            @AuthenticationPrincipal CustomUserDetails userDetails,
            @RequestBody ReceiptRequest request) {

        return receiptService.createReceipt(
                userDetails.getId(),
                request);
    }

    @GetMapping
    public List<ReceiptResponse> getAllReceipts(
            @AuthenticationPrincipal CustomUserDetails userDetails) {
        return receiptService.getAllReceipts(userDetails.getId());
    }

    @GetMapping("/{id}")
    public ReceiptResponse getReceiptById(
            @PathVariable Long id,
            @AuthenticationPrincipal CustomUserDetails userDetails) {

        return receiptService.getReceiptById(
                id,
                userDetails.getId());
    }

    @PutMapping("/{id}")
    public ReceiptResponse updateReceipt(
            @PathVariable Long id,
            @AuthenticationPrincipal CustomUserDetails userDetails,
            @RequestBody ReceiptRequest request) {

        return receiptService.updateReceipt(
                id,
                userDetails.getId(),
                request);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteReceipt(
            @PathVariable Long id,
            @AuthenticationPrincipal CustomUserDetails userDetails) {

        receiptService.deleteReceipt(
                id,
                userDetails.getId());
    }
}
