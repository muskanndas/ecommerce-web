package com.shoppingemi.Payment.service;


import com.shoppingemi.Payment.dto.PaymentRequestDTO;
import com.shoppingemi.Payment.dto.PaymentResponseDTO;

import java.util.List;

public interface PaymentService {
    PaymentResponseDTO makePayment(PaymentRequestDTO request);
    List<PaymentResponseDTO> getPaymentsByUser(Long userId);
    List<PaymentResponseDTO> getPaymentsByOrder(Long orderId);
    List<PaymentResponseDTO> getPaymentsByEmi(Long emiPlanId);
}
