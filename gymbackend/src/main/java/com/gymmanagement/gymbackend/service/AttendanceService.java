package com.gymmanagement.gymbackend.service;

import com.gymmanagement.gymbackend.entity.Attendance;
import com.gymmanagement.gymbackend.repository.AttendanceRepository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class AttendanceService {

    @Autowired
    private AttendanceRepository attendanceRepository;

    // GET ALL
    public List<Attendance> getAllAttendance() {

        return attendanceRepository.findAll();
    }

    // ADD
    public Attendance addAttendance(
            Attendance attendance
    ) {

        return attendanceRepository.save(attendance);
    }

    // UPDATE
    public Attendance updateAttendance(
            Long id,
            Attendance updatedAttendance
    ) {

        Attendance attendance =
                attendanceRepository.findById(id)
                        .orElseThrow();

        attendance.setMemberName(
                updatedAttendance.getMemberName()
        );

        attendance.setDate(
                updatedAttendance.getDate()
        );

        attendance.setStatus(
                updatedAttendance.getStatus()
        );

        return attendanceRepository.save(attendance);
    }

    // DELETE
    public void deleteAttendance(Long id) {

        attendanceRepository.deleteById(id);
    }
}