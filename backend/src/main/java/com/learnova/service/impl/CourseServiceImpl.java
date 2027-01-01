
package com.learnova.service.impl;

import com.learnova.dto.CourseRequest;
import com.learnova.dto.CourseResponse;
import com.learnova.entity.Category;
import com.learnova.entity.Course;
import com.learnova.entity.User;
import com.learnova.repository.CategoryRepository;
import com.learnova.repository.CourseRepository;
import com.learnova.repository.UserRepository;
import com.learnova.service.CourseService;
import com.learnova.util.CourseMapper;

import lombok.RequiredArgsConstructor;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.List;
import java.util.Locale;

@Service
@RequiredArgsConstructor
@Transactional
public class CourseServiceImpl implements CourseService {

    private final CourseRepository courseRepository;
    private final CategoryRepository categoryRepository;
    private final UserRepository userRepository;

    @Override
    public CourseResponse createCourse(
            CourseRequest request,
            String userEmail,
            boolean isAdmin) {

        validateCourse(request);

        if (courseRepository.existsBySlug(request.slug())) {
            throw new IllegalArgumentException(
                    "Course slug already exists");
        }

        User instructor = userRepository.findByEmail(userEmail)
                .orElseThrow(() ->
                        new IllegalArgumentException("User not found"));

        if (!isAdmin &&
                !instructor.getRole().name().equals("INSTRUCTOR")) {
            throw new IllegalArgumentException(
                    "Only instructors can create courses");
        }

        Course course = new Course();
        applyRequest(course, request);

        course.setInstructor(instructor);

        Course savedCourse = courseRepository.save(course);

        return CourseMapper.toResponse(savedCourse);
    }

    @Override
    @Transactional(readOnly = true)
    public List<CourseResponse> getAllCourses() {

        return courseRepository.findAll()
                .stream()
                .map(CourseMapper::toResponse)
                .toList();
    }

    @Override
    @Transactional(readOnly = true)
    public List<CourseResponse> getPublishedCourses() {

        return courseRepository.findByStatusIgnoreCase("PUBLISHED")
                .stream()
                .map(CourseMapper::toResponse)
                .toList();
    }

    @Override
    @Transactional(readOnly = true)
    public CourseResponse getPublishedCourseById(Long id) {

        Course course = getCourseEntity(id);

        if (!"PUBLISHED".equalsIgnoreCase(course.getStatus())) {
            throw new IllegalArgumentException(
                    "Published course not found");
        }

        return CourseMapper.toResponse(course);
    }

    @Override
    public CourseResponse updateCourse(
            Long id,
            CourseRequest request,
            String userEmail,
            boolean isAdmin) {

        validateCourse(request);

        Course course = getCourseEntity(id);

        checkOwnership(course, userEmail, isAdmin);

        if (!course.getSlug().equals(request.slug())
                && courseRepository.existsBySlug(request.slug())) {
            throw new IllegalArgumentException(
                    "Course slug already exists");
        }

        applyRequest(course, request);

        Course updatedCourse = courseRepository.save(course);

        return CourseMapper.toResponse(updatedCourse);
    }

    @Override
    public void deleteCourse(
            Long id,
            String userEmail,
            boolean isAdmin) {

        Course course = getCourseEntity(id);

        checkOwnership(course, userEmail, isAdmin);

        courseRepository.delete(course);
    }

    @Override
    @Transactional(readOnly = true)
    public List<CourseResponse> searchCourses(String keyword) {

        return courseRepository
                .findByTitleContainingIgnoreCase(keyword)
                .stream()
                .filter(course ->
                        "PUBLISHED".equalsIgnoreCase(course.getStatus()))
                .map(CourseMapper::toResponse)
                .toList();
    }

    @Override
    @Transactional(readOnly = true)
    public List<CourseResponse> getCoursesByCategory(Long categoryId) {

        return courseRepository.findByCategoryId(categoryId)
                .stream()
                .filter(course ->
                        "PUBLISHED".equalsIgnoreCase(course.getStatus()))
                .map(CourseMapper::toResponse)
                .toList();
    }

    @Override
    @Transactional(readOnly = true)
    public List<CourseResponse> getCoursesByInstructor(
            Long instructorId,
            String userEmail,
            boolean isAdmin) {

        if (!isAdmin) {
            User currentUser = userRepository.findByEmail(userEmail)
                    .orElseThrow(() ->
                            new IllegalArgumentException("User not found"));

            if (!currentUser.getRole().name().equals("INSTRUCTOR")
                    || !currentUser.getId().equals(instructorId)) {
                throw new IllegalArgumentException(
                        "You are not authorized to view these courses");
            }
        }

        return courseRepository.findByInstructorId(instructorId)
                .stream()
                .map(CourseMapper::toResponse)
                .toList();
    }

    private Course getCourseEntity(Long id) {

        return courseRepository.findById(id)
                .orElseThrow(() ->
                        new IllegalArgumentException("Course not found"));
    }

    private void checkOwnership(
            Course course,
            String userEmail,
            boolean isAdmin) {

        if (isAdmin) {
            return;
        }

        if (course.getInstructor() == null
                || !course.getInstructor().getEmail()
                        .equalsIgnoreCase(userEmail)) {

            throw new IllegalArgumentException(
                    "You are not authorized to manage this course");
        }
    }

    private void applyRequest(
            Course course,
            CourseRequest request) {

        Category category = categoryRepository.findById(
                request.categoryId()
        ).orElseThrow(() ->
                new IllegalArgumentException("Category not found"));

        course.setTitle(request.title().trim());
        course.setSlug(request.slug().trim());
        course.setDescription(request.description());
        course.setThumbnailUrl(request.thumbnailUrl());
        course.setPrice(request.price());
        course.setLevel(request.level().toUpperCase(Locale.ROOT));
        course.setStatus(request.status().toUpperCase(Locale.ROOT));
        course.setCategory(category);
    }

    private void validateCourse(CourseRequest request) {

        if (request.price() == null
                || request.price().compareTo(BigDecimal.ZERO) < 0) {
            throw new IllegalArgumentException(
                    "Course price cannot be negative");
        }

        if (request.level() == null
                || !List.of("BEGINNER", "INTERMEDIATE", "ADVANCED")
                        .contains(request.level().toUpperCase(Locale.ROOT))) {

            throw new IllegalArgumentException("Invalid course level");
        }

        if (request.status() == null
                || !List.of("DRAFT", "PUBLISHED")
                        .contains(request.status().toUpperCase(Locale.ROOT))) {

            throw new IllegalArgumentException("Invalid course status");
        }
    }
}
