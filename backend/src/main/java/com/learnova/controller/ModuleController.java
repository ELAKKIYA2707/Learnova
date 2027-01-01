package com.learnova.controller;

import com.learnova.dto.ModuleRequest;
import com.learnova.dto.ModuleResponse;
import com.learnova.service.ModuleService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/courses/{courseId}/modules")
@RequiredArgsConstructor
@CrossOrigin(origins = "http://localhost:5173")
public class ModuleController {

    private final ModuleService moduleService;

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public ModuleResponse createModule(
            @PathVariable Long courseId,
            @Valid @RequestBody ModuleRequest request,
            Authentication authentication) {

        return moduleService.createModule(
                courseId,
                request,
                authentication.getName(),
                isAdmin(authentication)
        );
    }

    @GetMapping
    public List<ModuleResponse> getModules(@PathVariable Long courseId) {
        return moduleService.getModulesByCourse(courseId);
    }

    @PutMapping("/{moduleId}")
    public ModuleResponse updateModule(
            @PathVariable Long moduleId,
            @Valid @RequestBody ModuleRequest request,
            Authentication authentication) {

        return moduleService.updateModule(
                moduleId,
                request,
                authentication.getName(),
                isAdmin(authentication)
        );
    }

    @DeleteMapping("/{moduleId}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteModule(
            @PathVariable Long moduleId,
            Authentication authentication) {

        moduleService.deleteModule(
                moduleId,
                authentication.getName(),
                isAdmin(authentication)
        );
    }

    private boolean isAdmin(Authentication authentication) {
        return authentication.getAuthorities().stream()
                .anyMatch(authority ->
                        authority.getAuthority().equals("ROLE_ADMIN"));
    }
}
