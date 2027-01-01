package com.learnova.controller;

import com.learnova.dto.AdminStatsResponse;
import com.learnova.dto.AdminUserResponse;
import com.learnova.entity.User;
import com.learnova.repository.CategoryRepository;
import com.learnova.repository.CourseRepository;
import com.learnova.repository.EnrollmentRepository;
import com.learnova.repository.UserRepository;

import lombok.RequiredArgsConstructor;

import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/admin")
@RequiredArgsConstructor
@CrossOrigin(origins = "http://localhost:5173")
public class AdminController {

    private final UserRepository userRepository;
    private final CourseRepository courseRepository;
    private final EnrollmentRepository enrollmentRepository;
    private final CategoryRepository categoryRepository;

    @GetMapping("/stats")
    public AdminStatsResponse getDashboardStats() {

        List<User> users = userRepository.findAll();

        long students = users.stream()
                .filter(user -> "STUDENT".equals(user.getRole().name()))
                .count();

        long instructors = users.stream()
                .filter(user -> "INSTRUCTOR".equals(user.getRole().name()))
                .count();

        long admins = users.stream()
                .filter(user -> "ADMIN".equals(user.getRole().name()))
                .count();

        long publishedCourses = courseRepository.findAll().stream()
                .filter(course -> "PUBLISHED".equalsIgnoreCase(course.getStatus()))
                .count();

        return new AdminStatsResponse(
                users.size(),
                students,
                instructors,
                admins,
                courseRepository.count(),
                publishedCourses,
                enrollmentRepository.count(),
                categoryRepository.count()
        );
    }

    @GetMapping("/users")
    public List<AdminUserResponse> getAllUsers() {

        return userRepository.findAll().stream()
                .map(user -> new AdminUserResponse(
                        user.getId(),
                        user.getFullName(),
                        user.getEmail(),
                        user.getRole().name(),
                        user.getActive(),
                        user.getCreatedAt()
                ))
                .toList();
    }
}