package com.learnova.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.PositiveOrZero;
import jakarta.validation.constraints.Size;

public record LessonRequest(
    @NotBlank(message = "Lesson title is required")
    @Size(max = 200)
    String title,

    @Size(max = 2000)
    String description,

    @Size(max = 1000)
    String videoUrl,

    @Size(max = 1000)
    String resourceUrl,

    @NotNull(message = "Duration is required")
    @PositiveOrZero
    Integer durationMinutes,

    @NotNull(message = "Lesson order is required")
    @PositiveOrZero
    Integer lessonOrder,

    Boolean preview
) {}
