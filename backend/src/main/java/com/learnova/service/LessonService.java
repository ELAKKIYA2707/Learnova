package com.learnova.service;

import com.learnova.dto.LessonRequest;
import com.learnova.dto.LessonResponse;
import java.util.List;

public interface LessonService {

    LessonResponse createLesson(Long moduleId, LessonRequest request, String userEmail, boolean isAdmin);

    List<LessonResponse> getLessonsByModule(Long moduleId, String userEmail, boolean isAdmin);

    LessonResponse updateLesson(Long lessonId, LessonRequest request, String userEmail, boolean isAdmin);

    void deleteLesson(Long lessonId, String userEmail, boolean isAdmin);
}
