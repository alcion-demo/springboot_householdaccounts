package com.example.docker_compose_rest_spring_boot.receipt.controller;

import com.example.docker_compose_rest_spring_boot.receipt.dto.ReceiptRequest;
import com.example.docker_compose_rest_spring_boot.receipt.entity.Receipt;
import com.example.docker_compose_rest_spring_boot.receipt.service.ReceiptService;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import com.example.docker_compose_rest_spring_boot.receipt.dto.ReceiptResponse;
import java.util.List;
import org.springframework.web.bind.annotation.DeleteMapping;

@RestController
@RequestMapping("/api/receipts")
public class ReceiptController {

    private final ReceiptService receiptService;

    public ReceiptController(ReceiptService receiptService) {
        this.receiptService = receiptService;
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Receipt createReceipt(@RequestBody ReceiptRequest request) {
        return receiptService.createReceipt(request);
    }

    @GetMapping
    public List<ReceiptResponse> getAllReceipts() {
        return receiptService.getAllReceipts();
    }

    @GetMapping("/{id}")
    public ReceiptResponse getReceiptById(@PathVariable Long id) {
        return receiptService.getReceiptById(id);
    }

    @PutMapping("/{id}")
    public ReceiptResponse updateReceipt(
            @PathVariable Long id,
            @RequestBody ReceiptRequest request) {

        return receiptService.updateReceipt(id, request);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteReceipt(@PathVariable Long id) {
        receiptService.deleteReceipt(id);
    }
}
