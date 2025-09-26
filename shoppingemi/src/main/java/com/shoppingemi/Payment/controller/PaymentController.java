package com.shoppingemi.Payment.controller;

import com.shoppingemi.Payment.dto.PaymentRequestDTO;
import com.shoppingemi.Payment.dto.PaymentResponseDTO;
import com.shoppingemi.Payment.service.PaymentService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/payments")
public class PaymentController {

    private final PaymentService paymentService;

    public PaymentController(PaymentService paymentService) {
        this.paymentService = paymentService;
    }

    @PostMapping
    public ResponseEntity<PaymentResponseDTO> makePayment(@RequestBody PaymentRequestDTO request) {
        return ResponseEntity.ok(paymentService.makePayment(request));
    }

    @GetMapping("/user/{userId}")
    public ResponseEntity<List<PaymentResponseDTO>> getPaymentsByUser(@PathVariable Long userId) {
        return ResponseEntity.ok(paymentService.getPaymentsByUser(userId));
    }

    @GetMapping("/order/{orderId}")
    public ResponseEntity<List<PaymentResponseDTO>> getPaymentsByOrder(@PathVariable Long orderId) {
        return ResponseEntity.ok(paymentService.getPaymentsByOrder(orderId));
    }

    @GetMapping("/emi/{emiPlanId}")
    public ResponseEntity<List<PaymentResponseDTO>> getPaymentsByEmi(@PathVariable Long emiPlanId) {
        return ResponseEntity.ok(paymentService.getPaymentsByEmi(emiPlanId));
    }
}

