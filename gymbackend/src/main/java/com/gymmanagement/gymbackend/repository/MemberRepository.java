package com.gymmanagement.gymbackend.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.gymmanagement.gymbackend.entity.Member;

public interface MemberRepository
        extends JpaRepository<Member, Long> {
}