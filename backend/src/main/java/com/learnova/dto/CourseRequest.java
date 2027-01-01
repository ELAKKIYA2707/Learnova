
package com.learnova.dto;

import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

import java.math.BigDecimal;

public record CourseRequest(

        @NotBlank(message = "Course title is required")
        @Size(max = 200)
        String title,

        @NotBlank(message = "Course slug is required")
        @Size(max = 220)
        String slug,

        @Size(max = 2000)
        String description,

        @Size(max = 500)
        String thumbnailUrl,

        @NotNull(message = "Course price is required")
        @DecimalMin(value = "0.00", message = "Price cannot be negative")
        BigDecimal price,

        @NotBlank(message = "Course level is required")
        String level,

        @NotBlank(message = "Course status is required")
        String status,

        @NotNull(message = "Category is required")
        Long categoryId

) {
}
