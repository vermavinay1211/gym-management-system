package com.gymmanagement.gymbackend.controller;

import com.gymmanagement.gymbackend.entity.Trainer;
import com.gymmanagement.gymbackend.repository.TrainerRepository;

import org.springframework.beans.factory.annotation.Autowired;

import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/trainers")
@CrossOrigin("*")
public class TrainerController {

    @Autowired
    private TrainerRepository trainerRepository;

    @GetMapping
    public List<Trainer> getAllTrainers() {

        return trainerRepository.findAll();
    }

    @PostMapping
    public Trainer addTrainer(
            @RequestBody Trainer trainer
    ) {

        return trainerRepository.save(trainer);
    }

    @PutMapping("/{id}")
    public Trainer updateTrainer(
            @PathVariable Long id,
            @RequestBody Trainer updatedTrainer
    ) {

        updatedTrainer.setId(id);

        return trainerRepository.save(updatedTrainer);
    }

    @DeleteMapping("/{id}")
    public String deleteTrainer(
            @PathVariable Long id
    ) {

        trainerRepository.deleteById(id);

        return "Trainer Deleted Successfully";
    }
}