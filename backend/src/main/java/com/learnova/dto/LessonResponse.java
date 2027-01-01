package com.learnova.dto;

import java.time.LocalDateTime;

public record LessonResponse(
    Long id,
    String title,
    String description,
    String videoUrl,
    String resourceUrl,
    Integer durationMinutes,
    Integer lessonOrder,
    Boolean preview,
    Long moduleId,
    LocalDateTime createdAt
) {}
