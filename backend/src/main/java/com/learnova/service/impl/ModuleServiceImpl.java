package com.learnova.service.impl;

import com.learnova.dto.ModuleRequest;
import com.learnova.dto.ModuleResponse;
import com.learnova.entity.Course;
import com.learnova.entity.CourseModule;
import com.learnova.entity.User;
import com.learnova.repository.CourseModuleRepository;
import com.learnova.repository.CourseRepository;
import com.learnova.repository.UserRepository;
import com.learnova.service.ModuleService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional
public class ModuleServiceImpl implements ModuleService {

    private final CourseModuleRepository moduleRepository;
    private final CourseRepository courseRepository;
    private final UserRepository userRepository;

    @Override
    public ModuleResponse createModule(Long courseId, ModuleRequest request,
                                       String userEmail, boolean isAdmin) {
        Course course = getCourse(courseId);
        checkOwnership(course, userEmail, isAdmin);

        CourseModule module = CourseModule.builder()
                .title(request.title().trim())
                .description(request.description())
                .moduleOrder(request.moduleOrder())
                .course(course)
                .build();

        return toResponse(moduleRepository.save(module));
    }

    @Override
    @Transactional(readOnly = true)
    public List<ModuleResponse> getModulesByCourse(Long courseId) {
        return moduleRepository.findByCourseIdOrderByModuleOrderAsc(courseId)
                .stream().map(this::toResponse).toList();
    }

    @Override
    public ModuleResponse updateModule(Long moduleId, ModuleRequest request,
                                       String userEmail, boolean isAdmin) {
        CourseModule module = getModule(moduleId);
        checkOwnership(module.getCourse(), userEmail, isAdmin);

        module.setTitle(request.title().trim());
        module.setDescription(request.description());
        module.setModuleOrder(request.moduleOrder());

        return toResponse(moduleRepository.save(module));
    }

    @Override
    public void deleteModule(Long moduleId, String userEmail, boolean isAdmin) {
        CourseModule module = getModule(moduleId);
        checkOwnership(module.getCourse(), userEmail, isAdmin);
        moduleRepository.delete(module);
    }

    private Course getCourse(Long id) {
        return courseRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Course not found"));
    }

    private CourseModule getModule(Long id) {
        return moduleRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Module not found"));
    }

    private void checkOwnership(Course course, String userEmail, boolean isAdmin) {
        if (isAdmin) return;

        if (course.getInstructor() == null ||
                !course.getInstructor().getEmail().equalsIgnoreCase(userEmail)) {
            throw new IllegalArgumentException(
                    "You are not authorized to manage this module");
        }
    }

    private ModuleResponse toResponse(CourseModule module) {
        return new ModuleResponse(
                module.getId(),
                module.getTitle(),
                module.getDescription(),
                module.getModuleOrder(),
                module.getCourse().getId(),
                module.getCreatedAt()
        );
    }
}
