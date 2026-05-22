package com.gymmanagement.gymbackend.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.gymmanagement.gymbackend.entity.Trainer;

public interface TrainerRepository
        extends JpaRepository<Trainer, Long> {
}