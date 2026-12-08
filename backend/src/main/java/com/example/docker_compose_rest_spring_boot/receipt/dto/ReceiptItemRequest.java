package com.example.docker_compose_rest_spring_boot.receipt.dto;

public class ReceiptItemRequest {

    private String itemName;
    private Integer quantity;
    private Integer unitPrice;

    public ReceiptItemRequest() {
    }

    public String getItemName() {
        return itemName;
    }

    public Integer getQuantity() {
        return quantity;
    }

    public Integer getUnitPrice() {
        return unitPrice;
    }

    public void setItemName(String itemName) {
        this.itemName = itemName;
    }

    public void setQuantity(Integer quantity) {
        this.quantity = quantity;
    }

    public void setUnitPrice(Integer unitPrice) {
        this.unitPrice = unitPrice;
    }

    public Integer getSubtotal() {
        return quantity * unitPrice;
    }
}