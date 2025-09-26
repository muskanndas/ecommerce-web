package com.shoppingemi.Order.service.impl;

import com.shoppingemi.Emi.entity.EmiPlan;
import com.shoppingemi.Emi.repository.EmiRepository;
import com.shoppingemi.Order.dto.*;
import com.shoppingemi.Order.entity.Order;
import com.shoppingemi.Order.entity.OrderItem;
import com.shoppingemi.Order.repository.OrderItemRepository;
import com.shoppingemi.Order.repository.OrderRepository;
import com.shoppingemi.Order.service.OrderService;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class OrderServiceImpl implements OrderService {

    private final OrderRepository orderRepository;
    private final OrderItemRepository orderItemRepository;
    private final EmiRepository emiRepository;

    public OrderServiceImpl(OrderRepository orderRepository,
                            OrderItemRepository orderItemRepository,
                            EmiRepository emiRepository) {
        this.orderRepository = orderRepository;
        this.orderItemRepository = orderItemRepository;
        this.emiRepository = emiRepository;
    }

    @Override
    public OrderResponseDTO createOrder(OrderRequestDTO request) {
        Order order = new Order();
        order.setUserId(request.getUserId());
        order.setStatus("PENDING");
        order.setPaymentType(request.getPaymentType() != null ? request.getPaymentType() : "PENDING");
        Order savedOrder = orderRepository.save(order);

        List<OrderItem> orderItems = request.getItems().stream().map(itemDTO -> {
            OrderItem item = new OrderItem();
            item.setOrder(savedOrder);
            item.setProductId(itemDTO.getProductId());
            item.setQuantity(itemDTO.getQuantity());
            return item;
        }).collect(Collectors.toList());

        orderItemRepository.saveAll(orderItems);
        savedOrder.setOrderItems(orderItems);

        if ("EMI".equalsIgnoreCase(request.getPaymentType())) {
            orderItems.forEach(item -> {
                EmiPlan emi = new EmiPlan();
                emi.setUserId(order.getUserId());
                emi.setOrderItemId(item.getId());
                emi.setDurationMonths(request.getDurationMonths());
                emi.setMonthlyInstallment(item.getQuantity() * 1000); // example calculation
                emi.setStartDate(request.getEmiStartDate());
                emi.setDueDate(request.getEmiStartDate().plusMonths(1));
                emi.setLateFeePerMonth(request.getLateFeePerMonth());
                emiRepository.save(emi);
            });
            order.setStatus("COMPLETED");
            orderRepository.save(order);
        } else if ("FULL".equalsIgnoreCase(request.getPaymentType())) {
            order.setStatus("COMPLETED");
            orderRepository.save(order);
        }

        OrderResponseDTO response = new OrderResponseDTO();
        response.setOrderId(savedOrder.getId());
        response.setUserId(savedOrder.getUserId());
        response.setStatus(savedOrder.getStatus());
        response.setPaymentType(savedOrder.getPaymentType());
        response.setCreatedAt(savedOrder.getCreatedAt());
        response.setItems(request.getItems());

        return response;
    }

    @Override
    public List<OrderResponseDTO> getOrdersByUser(Long userId) {
        return orderRepository.findByUserId(userId)
                .stream()
                .map(order -> {
                    OrderResponseDTO dto = new OrderResponseDTO();
                    dto.setOrderId(order.getId());
                    dto.setUserId(order.getUserId());
                    dto.setStatus(order.getStatus());
                    dto.setPaymentType(order.getPaymentType());
                    dto.setCreatedAt(order.getCreatedAt());
                    List<OrderItemRequestDTO> items = order.getOrderItems()
                            .stream()
                            .map(item -> {
                                OrderItemRequestDTO itemDTO = new OrderItemRequestDTO();
                                itemDTO.setProductId(item.getProductId());
                                itemDTO.setQuantity(item.getQuantity());
                                return itemDTO;
                            }).collect(Collectors.toList());
                    dto.setItems(items);
                    return dto;
                })
                .collect(Collectors.toList());
    }

    @Override
    public OrderResponseDTO updatePaymentOption(Long orderId, OrderPaymentDTO paymentDTO) {
        Order order = orderRepository.findById(orderId)
                .orElseThrow(() -> new RuntimeException("Order not found"));

        order.setPaymentType(paymentDTO.getPaymentType());

        if ("FULL".equalsIgnoreCase(paymentDTO.getPaymentType())) {
            order.setStatus("COMPLETED");
        } else if ("EMI".equalsIgnoreCase(paymentDTO.getPaymentType())) {
            order.getOrderItems().forEach(item -> {
                EmiPlan emi = new EmiPlan();
                emi.setUserId(order.getUserId());
                emi.setOrderItemId(item.getId());
                emi.setDurationMonths(paymentDTO.getDurationMonths());
                emi.setMonthlyInstallment(
                        (item.getQuantity() * 1000.0) / paymentDTO.getDurationMonths() // placeholder calculation
                );
                emi.setStartDate(paymentDTO.getStartDate());
                emi.setDueDate(paymentDTO.getStartDate().plusMonths(1));
                emi.setLateFeePerMonth(paymentDTO.getLateFeePerMonth());
                emiRepository.save(emi);
            });
            order.setStatus("COMPLETED");
        }

        orderRepository.save(order);

        // map response
        OrderResponseDTO response = new OrderResponseDTO();
        response.setOrderId(order.getId());
        response.setUserId(order.getUserId());
        response.setStatus(order.getStatus());
        response.setPaymentType(order.getPaymentType());
        response.setCreatedAt(order.getCreatedAt());
        response.setItems(order.getOrderItems().stream().map(item -> {
            OrderItemRequestDTO dto = new OrderItemRequestDTO();
            dto.setProductId(item.getProductId());
            dto.setQuantity(item.getQuantity());
            return dto;
        }).collect(Collectors.toList()));
        return response;
    }
}
