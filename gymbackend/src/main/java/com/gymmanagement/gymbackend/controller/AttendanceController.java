package com.gymmanagement.gymbackend.controller;

import com.gymmanagement.gymbackend.entity.Attendance;
import com.gymmanagement.gymbackend.repository.AttendanceRepository;

import org.springframework.beans.factory.annotation.Autowired;

import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/attendance")
@CrossOrigin("*")
public class AttendanceController {

    @Autowired
    private AttendanceRepository attendanceRepository;

    @GetMapping
    public List<Attendance> getAllAttendance() {

        return attendanceRepository.findAll();
    }

    @PostMapping
    public Attendance addAttendance(
            @RequestBody Attendance attendance
    ) {

        return attendanceRepository.save(attendance);
    }

    @PutMapping("/{id}")
    public Attendance updateAttendance(
            @PathVariable Long id,
            @RequestBody Attendance updatedAttendance
    ) {

        updatedAttendance.setId(id);

        return attendanceRepository.save(updatedAttendance);
    }

    @DeleteMapping("/{id}")
    public String deleteAttendance(
            @PathVariable Long id
    ) {

        attendanceRepository.deleteById(id);

        return "Attendance Deleted Successfully";
    }
}