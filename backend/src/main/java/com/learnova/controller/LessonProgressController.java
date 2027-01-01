
package com.learnova.controller;

import com.learnova.dto.LessonProgressResponse;
import com.learnova.service.LessonProgressService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api")
@RequiredArgsConstructor
@CrossOrigin(origins = "http://localhost:5173")
public class LessonProgressController {

    private final LessonProgressService lessonProgressService;

    @PostMapping("/lessons/{lessonId}/complete")
    @ResponseStatus(HttpStatus.OK)
    public LessonProgressResponse completeLesson(
            @PathVariable Long lessonId,
            Authentication authentication) {

        return lessonProgressService.completeLesson(
                lessonId,
                authentication.getName()
        );
    }

    @GetMapping("/enrollments/{enrollmentId}/progress")
    public List<LessonProgressResponse> getCourseProgress(
            @PathVariable Long enrollmentId,
            Authentication authentication) {

        return lessonProgressService.getCourseProgress(
                enrollmentId,
                authentication.getName()
        );
    }
}
