package com.gymmanagement.gymbackend.controller;

import com.gymmanagement.gymbackend.entity.Member;
import com.gymmanagement.gymbackend.repository.MemberRepository;

import org.springframework.beans.factory.annotation.Autowired;

import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/members")
@CrossOrigin("*")
public class MemberController {

    @Autowired
    private MemberRepository memberRepository;

    // GET ALL MEMBERS
    @GetMapping
    public List<Member> getAllMembers() {

        return memberRepository.findAll();
    }

    // ADD MEMBER
    @PostMapping
    public Member addMember(
            @RequestBody Member member
    ) {

        return memberRepository.save(member);
    }

    // UPDATE MEMBER
    @PutMapping("/{id}")
    public Member updateMember(
            @PathVariable Long id,
            @RequestBody Member updatedMember
    ) {

        updatedMember.setId(id);

        return memberRepository.save(updatedMember);
    }

    // DELETE MEMBER
    @DeleteMapping("/{id}")
    public String deleteMember(
            @PathVariable Long id
    ) {

        memberRepository.deleteById(id);

        return "Member Deleted Successfully";
    }
}