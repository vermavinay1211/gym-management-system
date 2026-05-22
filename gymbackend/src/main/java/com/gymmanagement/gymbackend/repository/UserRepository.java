package com.gymmanagement.gymbackend.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.gymmanagement.gymbackend.entity.User;

public interface UserRepository
        extends JpaRepository<User, Long> {

    User findByEmail(String email);
}