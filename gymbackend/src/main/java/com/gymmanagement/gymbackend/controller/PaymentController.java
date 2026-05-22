package com.gymmanagement.gymbackend.controller;

import com.gymmanagement.gymbackend.entity.Payment;
import com.gymmanagement.gymbackend.repository.PaymentRepository;

import org.springframework.beans.factory.annotation.Autowired;

import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/payments")
@CrossOrigin("*")
public class PaymentController {

    @Autowired
    private PaymentRepository paymentRepository;

    @GetMapping
    public List<Payment> getAllPayments() {

        return paymentRepository.findAll();
    }

    @PostMapping
    public Payment addPayment(
            @RequestBody Payment payment
    ) {

        return paymentRepository.save(payment);
    }

    @PutMapping("/{id}")
    public Payment updatePayment(
            @PathVariable Long id,
            @RequestBody Payment updatedPayment
    ) {

        updatedPayment.setId(id);

        return paymentRepository.save(updatedPayment);
    }

    @DeleteMapping("/{id}")
    public String deletePayment(
            @PathVariable Long id
    ) {

        paymentRepository.deleteById(id);

        return "Payment Deleted Successfully";
    }
}