package com.gymmanagement.gymbackend.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.gymmanagement.gymbackend.entity.Payment;

public interface PaymentRepository
        extends JpaRepository<Payment, Long> {
}