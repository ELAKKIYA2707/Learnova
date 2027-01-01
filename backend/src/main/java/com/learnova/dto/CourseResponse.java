
package com.learnova.dto;

import java.math.BigDecimal;
import java.time.LocalDateTime;

public record CourseResponse(
        Long id,
        String title,
        String slug,
        String description,
        String thumbnailUrl,
        BigDecimal price,
        String level,
        String status,
        Long categoryId,
        String categoryName,
        Long instructorId,
        String instructorName,
        LocalDateTime createdAt,
        LocalDateTime updatedAt
) {
}
