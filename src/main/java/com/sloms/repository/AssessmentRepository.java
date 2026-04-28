package com.sloms.repository;

import com.sloms.model.Assessment;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface AssessmentRepository extends JpaRepository<Assessment, String> {
    List<Assessment> findByStudentId(String studentId);
    void deleteByStudentId(String studentId);
}
