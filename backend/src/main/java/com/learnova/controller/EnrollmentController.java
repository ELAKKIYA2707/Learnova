package com.learnova.controller;

import com.learnova.dto.EnrollmentResponse;
import com.learnova.service.EnrollmentService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api")
@RequiredArgsConstructor
public class EnrollmentController {

    private final EnrollmentService enrollmentService;

    @PostMapping("/enrollments/{courseId}")
    @ResponseStatus(HttpStatus.CREATED)
    public EnrollmentResponse enroll(
            @PathVariable Long courseId,
            Authentication authentication) {
        return enrollmentService.enroll(courseId, authentication.getName());
    }

    @GetMapping("/enrollments/my")
    public List<EnrollmentResponse> getMyEnrollments(
            Authentication authentication) {
        return enrollmentService.getMyEnrollments(authentication.getName());
    }

    @GetMapping("/courses/{courseId}/enrollments")
    public List<EnrollmentResponse> getCourseEnrollments(
            @PathVariable Long courseId,
            Authentication authentication) {
        return enrollmentService.getCourseEnrollments(
                courseId, authentication.getName());
    }
}