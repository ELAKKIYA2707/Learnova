package com.learnova.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.PositiveOrZero;
import jakarta.validation.constraints.Size;

public record ModuleRequest(
    @NotBlank(message = "Module title is required")
    @Size(max = 200)
    String title,

    @Size(max = 1000)
    String description,

    @NotNull(message = "Module order is required")
    @PositiveOrZero
    Integer moduleOrder
) {}
