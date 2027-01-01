
package com.learnova.service.impl;

import com.learnova.dto.LessonRequest;
import com.learnova.dto.LessonResponse;
import com.learnova.entity.CourseModule;
import com.learnova.entity.Enrollment;
import com.learnova.entity.Lesson;
import com.learnova.entity.User;
import com.learnova.enums.EnrollmentStatus;
import com.learnova.repository.CourseModuleRepository;
import com.learnova.repository.EnrollmentRepository;
import com.learnova.repository.LessonRepository;
import com.learnova.repository.UserRepository;
import com.learnova.service.LessonService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional
public class LessonServiceImpl implements LessonService {

    private final LessonRepository lessonRepository;
    private final CourseModuleRepository moduleRepository;
    private final EnrollmentRepository enrollmentRepository;
    private final UserRepository userRepository;

    @Override
    public LessonResponse createLesson(
            Long moduleId,
            LessonRequest request,
            String userEmail,
            boolean isAdmin) {

        CourseModule module = getModule(moduleId);
        checkOwnership(module, userEmail, isAdmin);

        Lesson lesson = Lesson.builder()
                .title(request.title().trim())
                .description(request.description())
                .videoUrl(request.videoUrl())
                .resourceUrl(request.resourceUrl())
                .durationMinutes(request.durationMinutes())
                .lessonOrder(request.lessonOrder())
                .preview(Boolean.TRUE.equals(request.preview()))
                .module(module)
                .build();

        return toResponse(lessonRepository.save(lesson));
    }

    @Override
    @Transactional(readOnly = true)
    public List<LessonResponse> getLessonsByModule(
            Long moduleId,
            String userEmail,
            boolean isAdmin) {

        CourseModule module = getModule(moduleId);

        List<Lesson> lessons =
                lessonRepository.findByModuleIdOrderByLessonOrderAsc(moduleId);

        // Admins and the course instructor can view every lesson.
        if (isAdmin || isInstructor(module, userEmail)) {
            return lessons.stream()
                    .map(this::toResponse)
                    .toList();
        }

        User user = userRepository.findByEmail(userEmail)
                .orElseThrow(() ->
                        new IllegalArgumentException("User not found"));

        if (!"STUDENT".equals(user.getRole().name())) {
            throw new IllegalArgumentException(
                    "You are not authorized to view these lessons");
        }

        Long courseId = module.getCourse().getId();

        Enrollment enrollment = enrollmentRepository
                .findByStudentIdAndCourseId(user.getId(), courseId)
                .orElse(null);

        // Students with active or completed enrollment can view all lessons.
        if (enrollment != null) {

            if (enrollment.getStatus() == EnrollmentStatus.ACTIVE
                    || enrollment.getStatus() == EnrollmentStatus.COMPLETED) {

                return lessons.stream()
                        .map(this::toResponse)
                        .toList();
            }

            throw new IllegalArgumentException(
                    "Your enrollment is cancelled. Lesson access is denied");
        }

        // Students who have not enrolled can view preview lessons only.
        return lessons.stream()
                .filter(lesson -> Boolean.TRUE.equals(lesson.getPreview()))
                .map(this::toResponse)
                .toList();
    }

    @Override
    public LessonResponse updateLesson(
            Long lessonId,
            LessonRequest request,
            String userEmail,
            boolean isAdmin) {

        Lesson lesson = getLesson(lessonId);
        checkOwnership(lesson.getModule(), userEmail, isAdmin);

        lesson.setTitle(request.title().trim());
        lesson.setDescription(request.description());
        lesson.setVideoUrl(request.videoUrl());
        lesson.setResourceUrl(request.resourceUrl());
        lesson.setDurationMinutes(request.durationMinutes());
        lesson.setLessonOrder(request.lessonOrder());
        lesson.setPreview(Boolean.TRUE.equals(request.preview()));

        return toResponse(lessonRepository.save(lesson));
    }

    @Override
    public void deleteLesson(
            Long lessonId,
            String userEmail,
            boolean isAdmin) {

        Lesson lesson = getLesson(lessonId);
        checkOwnership(lesson.getModule(), userEmail, isAdmin);

        lessonRepository.delete(lesson);
    }

    private CourseModule getModule(Long id) {
        return moduleRepository.findById(id)
                .orElseThrow(() ->
                        new IllegalArgumentException("Module not found"));
    }

    private Lesson getLesson(Long id) {
        return lessonRepository.findById(id)
                .orElseThrow(() ->
                        new IllegalArgumentException("Lesson not found"));
    }

    private boolean isInstructor(
            CourseModule module,
            String userEmail) {

        return module.getCourse().getInstructor() != null
                && module.getCourse().getInstructor()
                        .getEmail().equalsIgnoreCase(userEmail);
    }

    private void checkOwnership(
            CourseModule module,
            String userEmail,
            boolean isAdmin) {

        if (isAdmin || isInstructor(module, userEmail)) {
            return;
        }

        throw new IllegalArgumentException(
                "You are not authorized to manage this lesson");
    }

    private LessonResponse toResponse(Lesson lesson) {
        return new LessonResponse(
                lesson.getId(),
                lesson.getTitle(),
                lesson.getDescription(),
                lesson.getVideoUrl(),
                lesson.getResourceUrl(),
                lesson.getDurationMinutes(),
                lesson.getLessonOrder(),
                lesson.getPreview(),
                lesson.getModule().getId(),
                lesson.getCreatedAt()
        );
    }
}
