package com.gymmanagement.gymbackend.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.gymmanagement.gymbackend.entity.Attendance;

public interface AttendanceRepository
        extends JpaRepository<Attendance, Long> {
}