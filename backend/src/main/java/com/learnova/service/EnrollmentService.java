package com.learnova.service;

import com.learnova.dto.EnrollmentResponse;
import java.util.List;

public interface EnrollmentService {

    EnrollmentResponse enroll(Long courseId, String studentEmail);

    List<EnrollmentResponse> getMyEnrollments(String studentEmail);

    List<EnrollmentResponse> getCourseEnrollments(Long courseId, String instructorEmail);
}