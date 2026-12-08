
package com.example.docker_compose_rest_spring_boot.receipt.service;

import com.example.docker_compose_rest_spring_boot.receipt.dto.ReceiptRequest;
import com.example.docker_compose_rest_spring_boot.receipt.dto.ReceiptItemRequest;
import com.example.docker_compose_rest_spring_boot.receipt.entity.Receipt;
import com.example.docker_compose_rest_spring_boot.receipt.entity.ReceiptItem;
import com.example.docker_compose_rest_spring_boot.receipt.repository.ReceiptRepository;
import com.example.docker_compose_rest_spring_boot.receipt.repository.ReceiptItemRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import com.example.docker_compose_rest_spring_boot.receipt.dto.ReceiptResponse;
import com.example.docker_compose_rest_spring_boot.receipt.dto.ReceiptItemResponse;
import java.util.List;
import org.springframework.web.server.ResponseStatusException;
import org.springframework.http.HttpStatus;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;
import java.util.List;

@Service
public class ReceiptService {

    private final ReceiptRepository receiptRepository;
    private final ReceiptItemRepository receiptItemRepository;

    public ReceiptService(
            ReceiptRepository receiptRepository,
            ReceiptItemRepository receiptItemRepository) {
        this.receiptRepository = receiptRepository;
        this.receiptItemRepository = receiptItemRepository;
    }

    @Transactional
    public Receipt createReceipt(ReceiptRequest request) {

        Receipt receipt = new Receipt();

        // レシート本体の登録
        receipt.setUserId(request.getUserId());
        receipt.setCategoryId(request.getCategoryId());
        receipt.setPurchaseDate(request.getPurchaseDate());
        receipt.setStoreName(request.getStoreName());
        receipt.setTotalAmount(request.getTotalAmount());
        receipt.setMemo(request.getMemo());

        Receipt savedReceipt = receiptRepository.save(receipt);

        // 商品明細の登録
        if (request.getItems() != null) {
            for (ReceiptItemRequest itemRequest : request.getItems()) {

                ReceiptItem item = new ReceiptItem();

                item.setReceiptId(savedReceipt.getId());
                item.setItemName(itemRequest.getItemName());
                item.setQuantity(itemRequest.getQuantity());
                item.setUnitPrice(itemRequest.getUnitPrice());

                receiptItemRepository.save(item);
            }
        }

        return savedReceipt;
    }

    public List<ReceiptResponse> getAllReceipts() {
        return receiptRepository.findAll()
                .stream()
                .map(this::toResponse)
                .toList();
    }

    public ReceiptResponse getReceiptById(Long id) {

        Receipt receipt = receiptRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "レシートが見つかりません。"));

        return toResponse(receipt);
    }

    private ReceiptResponse toResponse(Receipt receipt) {

        List<ReceiptItemResponse> items = receiptItemRepository.findByReceiptId(receipt.getId())
                .stream()
                .map(item -> new ReceiptItemResponse(
                        item.getId(),
                        item.getItemName(),
                        item.getQuantity(),
                        item.getUnitPrice()))
                .toList();

        return new ReceiptResponse(
                receipt.getId(),
                receipt.getUserId(),
                receipt.getCategoryId(),
                receipt.getPurchaseDate(),
                receipt.getStoreName(),
                receipt.getTotalAmount(),
                receipt.getMemo(),
                items);
    }

    @Transactional
    public ReceiptResponse updateReceipt(Long id, ReceiptRequest request) {

        // 更新対象のレシートを取得
        Receipt receipt = receiptRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "レシートが見つかりません。"));

        // レシート本体を更新
        receipt.setUserId(request.getUserId());
        receipt.setCategoryId(request.getCategoryId());
        receipt.setPurchaseDate(request.getPurchaseDate());
        receipt.setStoreName(request.getStoreName());
        receipt.setTotalAmount(request.getTotalAmount());
        receipt.setMemo(request.getMemo());

        receiptRepository.save(receipt);

        // 既存の明細を削除
        List<ReceiptItem> existingItems = receiptItemRepository.findByReceiptId(id);

        receiptItemRepository.deleteAll(existingItems);

        // リクエストの明細を登録し直す
        if (request.getItems() != null) {
            for (ReceiptItemRequest itemRequest : request.getItems()) {

                ReceiptItem item = new ReceiptItem();

                item.setReceiptId(receipt.getId());
                item.setItemName(itemRequest.getItemName());
                item.setQuantity(itemRequest.getQuantity());
                item.setUnitPrice(itemRequest.getUnitPrice());

                receiptItemRepository.save(item);
            }
        }

        // 更新後のレシートをDTOに変換して返す
        return toResponse(receipt);
    }

    @Transactional
    public void deleteReceipt(Long id) {

        // レシートが存在するか確認
        Receipt receipt = receiptRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "レシートが見つかりません。"));

        // 商品明細を先に削除
        List<ReceiptItem> items = receiptItemRepository.findByReceiptId(id);

        receiptItemRepository.deleteAll(items);

        // レシート本体を削除
        receiptRepository.delete(receipt);
    }
}
