
package com.learnova.controller;

import com.learnova.dto.CourseRequest;
import com.learnova.dto.CourseResponse;
import com.learnova.service.CourseService;

import jakarta.validation.Valid;

import lombok.RequiredArgsConstructor;

import org.springframework.http.HttpStatus;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/courses")
@RequiredArgsConstructor
@CrossOrigin(origins = "http://localhost:5173")
public class CourseController {

    private final CourseService courseService;

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public CourseResponse createCourse(
            @Valid @RequestBody CourseRequest request,
            Authentication authentication) {

        boolean isAdmin = isAdmin(authentication);

        return courseService.createCourse(
                request,
                authentication.getName(),
                isAdmin
        );
    }

    @GetMapping
    public List<CourseResponse> getPublishedCourses() {
        return courseService.getPublishedCourses();
    }

    @GetMapping("/all")
    public List<CourseResponse> getAllCoursesForManagement() {
        return courseService.getAllCourses();
    }

    @GetMapping("/{id}")
    public CourseResponse getCourseById(@PathVariable Long id) {
        return courseService.getPublishedCourseById(id);
    }

    @PutMapping("/{id}")
    public CourseResponse updateCourse(
            @PathVariable Long id,
            @Valid @RequestBody CourseRequest request,
            Authentication authentication) {

        return courseService.updateCourse(
                id,
                request,
                authentication.getName(),
                isAdmin(authentication)
        );
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteCourse(
            @PathVariable Long id,
            Authentication authentication) {

        courseService.deleteCourse(
                id,
                authentication.getName(),
                isAdmin(authentication)
        );
    }

    @GetMapping("/search")
    public List<CourseResponse> searchCourses(
            @RequestParam String keyword) {

        return courseService.searchCourses(keyword);
    }

    @GetMapping("/category/{categoryId}")
    public List<CourseResponse> getCoursesByCategory(
            @PathVariable Long categoryId) {

        return courseService.getCoursesByCategory(categoryId);
    }

    @GetMapping("/instructor/{instructorId}")
    public List<CourseResponse> getCoursesByInstructor(
            @PathVariable Long instructorId,
            Authentication authentication) {

        return courseService.getCoursesByInstructor(
                instructorId,
                authentication.getName(),
                isAdmin(authentication)
        );
    }

    private boolean isAdmin(Authentication authentication) {

        return authentication.getAuthorities().stream()
                .anyMatch(authority ->
                        authority.getAuthority().equals("ROLE_ADMIN"));
    }
}
