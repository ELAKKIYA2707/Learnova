
package com.learnova.dto;

import com.learnova.enums.UserRole;

public record AuthResponse(
    String token,
    Long userId,
    String fullName,
    String email,
    UserRole role,
    String message
) {}
