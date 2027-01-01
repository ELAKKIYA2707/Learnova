package com.learnova.controller;

import com.learnova.dto.LessonRequest;
import com.learnova.dto.LessonResponse;
import com.learnova.service.LessonService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/modules/{moduleId}/lessons")
@RequiredArgsConstructor
@CrossOrigin(origins = "http://localhost:5173")
public class LessonController {

    private final LessonService lessonService;

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public LessonResponse createLesson(
            @PathVariable Long moduleId,
            @Valid @RequestBody LessonRequest request,
            Authentication authentication) {

        return lessonService.createLesson(
                moduleId,
                request,
                authentication.getName(),
                isAdmin(authentication)
        );
    }

    @GetMapping
    public List<LessonResponse> getLessons(
            @PathVariable Long moduleId,
            Authentication authentication) {

        return lessonService.getLessonsByModule(
                moduleId,
                authentication.getName(),
                isAdmin(authentication)
        );
    }

    @PutMapping("/{lessonId}")
    public LessonResponse updateLesson(
            @PathVariable Long lessonId,
            @Valid @RequestBody LessonRequest request,
            Authentication authentication) {

        return lessonService.updateLesson(
                lessonId,
                request,
                authentication.getName(),
                isAdmin(authentication)
        );
    }

    @DeleteMapping("/{lessonId}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteLesson(
            @PathVariable Long lessonId,
            Authentication authentication) {

        lessonService.deleteLesson(
                lessonId,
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
