package com.learnova.dto;

import java.time.LocalDateTime;

public record ModuleResponse(
    Long id,
    String title,
    String description,
    Integer moduleOrder,
    Long courseId,
    LocalDateTime createdAt
) {}
