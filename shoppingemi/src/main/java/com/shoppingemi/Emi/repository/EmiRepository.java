package com.shoppingemi.Emi.repository;

import com.shoppingemi.Emi.entity.EmiPlan;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface EmiRepository extends JpaRepository<EmiPlan, Long> {

    // Fetch all EMI plans for a user
    List<EmiPlan> findAllByUserId(Long userId);
}

