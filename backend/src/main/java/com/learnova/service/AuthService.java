
package com.learnova.service;

import com.learnova.dto.AuthResponse;
import com.learnova.dto.LoginRequest;
import com.learnova.dto.RegisterRequest;

public interface AuthService {

    AuthResponse register(RegisterRequest request);

    AuthResponse login(LoginRequest request);
}
