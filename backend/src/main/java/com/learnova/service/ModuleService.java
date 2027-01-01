package com.learnova.service;

import com.learnova.dto.ModuleRequest;
import com.learnova.dto.ModuleResponse;
import java.util.List;

public interface ModuleService {

    ModuleResponse createModule(Long courseId, ModuleRequest request, String userEmail, boolean isAdmin);

    List<ModuleResponse> getModulesByCourse(Long courseId);

    ModuleResponse updateModule(Long moduleId, ModuleRequest request, String userEmail, boolean isAdmin);

    void deleteModule(Long moduleId, String userEmail, boolean isAdmin);
}
