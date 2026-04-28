package com.sloms.controller;

import com.sloms.model.Assessment;
import com.sloms.model.Student;
import com.sloms.repository.AssessmentRepository;
import com.sloms.repository.StudentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.*;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/reports")
public class ReportController {

    @Autowired
    private AssessmentRepository assessmentRepository;

    @Autowired
    private StudentRepository studentRepository;

    @GetMapping
    public Map<String, Object> getReports(@RequestParam(required = false) String studentId) {
        List<Assessment> assessments = studentId != null ? 
                assessmentRepository.findByStudentId(studentId) : 
                assessmentRepository.findAll();
        
        List<Student> students = studentRepository.findAll();

        double totalAverage = assessments.stream()
                .mapToInt(Assessment::getScore)
                .average()
                .orElse(0.0);

        Map<String, Double> subjectPerformance = assessments.stream()
                .collect(Collectors.groupingBy(
                        Assessment::getSubject,
                        Collectors.averagingInt(Assessment::getScore)
                ));

        Map<String, Object> response = new HashMap<>();
        response.put("totalStudents", students.size());
        response.put("totalAssessments", assessments.size());
        response.put("overallAverage", Math.round(totalAverage * 10) / 10.0);
        response.put("subjectPerformance", subjectPerformance);
        
        if (studentId != null) {
            response.put("strongAreas", subjectPerformance.entrySet().stream()
                    .filter(e -> e.getValue() >= 70)
                    .map(Map.Entry::getKey)
                    .toList());
            response.put("improveAreas", subjectPerformance.entrySet().stream()
                    .filter(e -> e.getValue() < 70)
                    .map(Map.Entry::getKey)
                    .toList());
        }

        return response;
    }
}
