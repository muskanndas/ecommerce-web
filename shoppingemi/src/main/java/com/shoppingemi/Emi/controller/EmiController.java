package com.shoppingemi.Emi.controller;

import com.shoppingemi.Emi.dto.EmiResponseDTO;
import com.shoppingemi.Emi.dto.UserEmiDashboardDTO;
import com.shoppingemi.Emi.service.EmiService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/emi")
public class EmiController {

    private final EmiService emiService;

    public EmiController(EmiService emiService) {
        this.emiService = emiService;
    }

    @GetMapping("/user/{userId}/all")
    public ResponseEntity<List<EmiResponseDTO>> getUserEmi(@PathVariable Long userId) {
        return ResponseEntity.ok(emiService.getEmiPlansByUser(userId));
    }

    @GetMapping("/user/{userId}/dashboard")
    public ResponseEntity<UserEmiDashboardDTO> getUserEmiDashboard(@PathVariable Long userId) {
        return ResponseEntity.ok(emiService.getUserEmiDashboard(userId));
    }
}
