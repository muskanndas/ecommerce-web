package com.shoppingemi.Order.service;

import com.shoppingemi.Order.dto.OrderPaymentDTO;
import com.shoppingemi.Order.dto.OrderRequestDTO;
import com.shoppingemi.Order.dto.OrderResponseDTO;

import java.util.List;

public interface OrderService {
    OrderResponseDTO createOrder(OrderRequestDTO request);
    List<OrderResponseDTO> getOrdersByUser(Long userId);
    OrderResponseDTO updatePaymentOption(Long orderId, OrderPaymentDTO paymentDTO);
}
