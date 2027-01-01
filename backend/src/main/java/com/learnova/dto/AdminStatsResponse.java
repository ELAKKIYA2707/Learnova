package com.learnova.dto;

public record AdminStatsResponse(
        long totalUsers,
        long totalStudents,
        long totalInstructors,
        long totalAdmins,
        long totalCourses,
        long publishedCourses,
        long totalEnrollments,
        long totalCategories
) {
}