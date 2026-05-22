package com.gymmanagement.gymbackend.service;

import com.gymmanagement.gymbackend.entity.Trainer;
import com.gymmanagement.gymbackend.repository.TrainerRepository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class TrainerService {

    @Autowired
    private TrainerRepository trainerRepository;

    // GET ALL
    public List<Trainer> getAllTrainers() {

        return trainerRepository.findAll();
    }

    // ADD
    public Trainer addTrainer(
            Trainer trainer
    ) {

        return trainerRepository.save(trainer);
    }

    // UPDATE
    public Trainer updateTrainer(
            Long id,
            Trainer updatedTrainer
    ) {

        Trainer trainer =
                trainerRepository.findById(id)
                        .orElseThrow();

        trainer.setName(
                updatedTrainer.getName()
        );

        trainer.setSpecialization(
                updatedTrainer.getSpecialization()
        );

        trainer.setExperience(
                updatedTrainer.getExperience()
        );

        trainer.setSalary(
                updatedTrainer.getSalary()
        );

        trainer.setStatus(
                updatedTrainer.getStatus()
        );

        return trainerRepository.save(trainer);
    }

    // DELETE
    public void deleteTrainer(Long id) {

        trainerRepository.deleteById(id);
    }
}