
package com.learnova.service;

import com.learnova.dto.LessonProgressResponse;

import java.util.List;

public interface LessonProgressService {

    LessonProgressResponse completeLesson(
            Long lessonId,
            String studentEmail
    );

    List<LessonProgressResponse> getCourseProgress(
            Long enrollmentId,
            String studentEmail
    );
}
