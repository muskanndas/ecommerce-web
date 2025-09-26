package com.shoppingemi.Order.controller;

import com.shoppingemi.Order.dto.OrderPaymentDTO;
import com.shoppingemi.Order.dto.OrderRequestDTO;
import com.shoppingemi.Order.dto.OrderResponseDTO;
import com.shoppingemi.Order.service.OrderService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/orders")
public class OrderController {

    private final OrderService orderService;

    public OrderController(OrderService orderService) {
        this.orderService = orderService;
    }

    @PostMapping
    public ResponseEntity<OrderResponseDTO> createOrder(@RequestBody OrderRequestDTO request) {
        return ResponseEntity.ok(orderService.createOrder(request));
    }

    @GetMapping("/user/{userId}")
    public ResponseEntity<List<OrderResponseDTO>> getOrdersByUser(@PathVariable Long userId) {
        return ResponseEntity.ok(orderService.getOrdersByUser(userId));
    }

    @PutMapping("/{orderId}/payment")
    public ResponseEntity<OrderResponseDTO> updatePayment(@PathVariable Long orderId,
                                                          @RequestBody OrderPaymentDTO paymentDTO) {
        return ResponseEntity.ok(orderService.updatePaymentOption(orderId, paymentDTO));
    }

}
