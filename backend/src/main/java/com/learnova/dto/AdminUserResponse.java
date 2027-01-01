package com.learnova.dto;

import java.time.LocalDateTime;

public record AdminUserResponse(
        Long id,
        String fullName,
        String email,
        String role,
        Boolean active,
        LocalDateTime createdAt
) {
}