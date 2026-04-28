package com.sloms.controller;

import com.sloms.model.Assessment;
import com.sloms.repository.AssessmentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;

@RestController
@RequestMapping("/api/assessments")
public class AssessmentController {

    @Autowired
    private AssessmentRepository assessmentRepository;

    @GetMapping
    public List<Assessment> getAllAssessments(@RequestParam(required = false) String studentId) {
        if (studentId != null) {
            return assessmentRepository.findByStudentId(studentId);
        }
        return assessmentRepository.findAll();
    }

    @PostMapping
    public ResponseEntity<?> createAssessment(@RequestBody Assessment assessment) {
        assessment.setId("assessment-" + System.currentTimeMillis());
        assessment.setCreatedAt(LocalDateTime.now());
        assessmentRepository.save(assessment);
        return ResponseEntity.ok(assessment);
    }
}
