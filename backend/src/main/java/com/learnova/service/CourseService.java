
package com.learnova.service;

import com.learnova.dto.CourseRequest;
import com.learnova.dto.CourseResponse;

import java.util.List;

public interface CourseService {

    CourseResponse createCourse(
            CourseRequest request,
            String userEmail,
            boolean isAdmin
    );

    List<CourseResponse> getAllCourses();

    List<CourseResponse> getPublishedCourses();

    CourseResponse getPublishedCourseById(Long id);

    CourseResponse updateCourse(
            Long id,
            CourseRequest request,
            String userEmail,
            boolean isAdmin
    );

    void deleteCourse(
            Long id,
            String userEmail,
            boolean isAdmin
    );

    List<CourseResponse> searchCourses(String keyword);

    List<CourseResponse> getCoursesByCategory(Long categoryId);

    List<CourseResponse> getCoursesByInstructor(
            Long instructorId,
            String userEmail,
            boolean isAdmin
    );
}
