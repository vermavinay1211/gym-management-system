package com.gymmanagement.gymbackend.service;

import com.gymmanagement.gymbackend.entity.Member;
import com.gymmanagement.gymbackend.repository.MemberRepository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class MemberService {

    @Autowired
    private MemberRepository memberRepository;

    // GET ALL MEMBERS
    public List<Member> getAllMembers() {

        return memberRepository.findAll();
    }

    // ADD MEMBER
    public Member addMember(Member member) {

        return memberRepository.save(member);
    }

    // UPDATE MEMBER
    public Member updateMember(
            Long id,
            Member updatedMember
    ) {

        Member member =
                memberRepository.findById(id)
                        .orElseThrow();

        member.setName(updatedMember.getName());
        member.setEmail(updatedMember.getEmail());
        member.setPhone(updatedMember.getPhone());
        member.setPlan(updatedMember.getPlan());
        member.setStatus(updatedMember.getStatus());
        member.setAmount(updatedMember.getAmount());

        return memberRepository.save(member);
    }

    // DELETE MEMBER
    public void deleteMember(Long id) {

        memberRepository.deleteById(id);
    }
}