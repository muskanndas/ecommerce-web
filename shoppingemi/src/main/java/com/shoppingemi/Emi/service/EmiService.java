package com.shoppingemi.Emi.service;

import com.shoppingemi.Emi.dto.UserEmiDashboardDTO;
import java.util.List;
import com.shoppingemi.Emi.dto.EmiResponseDTO;

public interface EmiService {

    List<EmiResponseDTO> getEmiPlansByUser(Long userId);

    UserEmiDashboardDTO getUserEmiDashboard(Long userId);
}
