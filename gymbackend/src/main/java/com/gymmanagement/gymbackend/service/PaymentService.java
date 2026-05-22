package com.gymmanagement.gymbackend.service;

import com.gymmanagement.gymbackend.entity.Payment;
import com.gymmanagement.gymbackend.repository.PaymentRepository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class PaymentService {

    @Autowired
    private PaymentRepository paymentRepository;

    // GET ALL
    public List<Payment> getAllPayments() {

        return paymentRepository.findAll();
    }

    // ADD
    public Payment addPayment(
            Payment payment
    ) {

        return paymentRepository.save(payment);
    }

    // UPDATE
    public Payment updatePayment(
            Long id,
            Payment updatedPayment
    ) {

        Payment payment =
                paymentRepository.findById(id)
                        .orElseThrow();

        payment.setMemberName(
                updatedPayment.getMemberName()
        );

        payment.setMembershipPlan(
                updatedPayment.getMembershipPlan()
        );

        payment.setAmount(
                updatedPayment.getAmount()
        );

        payment.setStartDate(
                updatedPayment.getStartDate()
        );

        payment.setExpiryDate(
                updatedPayment.getExpiryDate()
        );

        payment.setStatus(
                updatedPayment.getStatus()
        );

        return paymentRepository.save(payment);
    }

    // DELETE
    public void deletePayment(Long id) {

        paymentRepository.deleteById(id);
    }
}