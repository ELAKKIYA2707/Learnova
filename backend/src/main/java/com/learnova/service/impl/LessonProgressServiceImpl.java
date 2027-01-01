
package com.learnova.service.impl;

import com.learnova.dto.LessonProgressResponse;
import com.learnova.entity.Enrollment;
import com.learnova.entity.Lesson;
import com.learnova.entity.LessonProgress;
import com.learnova.entity.User;
import com.learnova.enums.EnrollmentStatus;
import com.learnova.enums.UserRole;
import com.learnova.repository.EnrollmentRepository;
import com.learnova.repository.LessonProgressRepository;
import com.learnova.repository.LessonRepository;
import com.learnova.repository.UserRepository;
import com.learnova.service.LessonProgressService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional
public class LessonProgressServiceImpl implements LessonProgressService {

    private final LessonProgressRepository progressRepository;
    private final LessonRepository lessonRepository;
    private final EnrollmentRepository enrollmentRepository;
    private final UserRepository userRepository;

    @Override
    public LessonProgressResponse completeLesson(
            Long lessonId,
            String studentEmail) {

        User student = userRepository.findByEmail(studentEmail)
                .orElseThrow(() ->
                        new IllegalArgumentException("Student not found"));

        if (student.getRole() != UserRole.STUDENT) {
            throw new IllegalArgumentException(
                    "Only students can complete lessons");
        }

        Lesson lesson = lessonRepository.findById(lessonId)
                .orElseThrow(() ->
                        new IllegalArgumentException("Lesson not found"));

        Long courseId = lesson.getModule().getCourse().getId();

        Enrollment enrollment = enrollmentRepository
                .findByStudentIdAndCourseId(student.getId(), courseId)
                .orElseThrow(() ->
                        new IllegalArgumentException(
                                "You are not enrolled in this course"));

        if (enrollment.getStatus() == EnrollmentStatus.CANCELLED) {
            throw new IllegalArgumentException(
                    "Your enrollment is cancelled");
        }

        LessonProgress progress = progressRepository
                .findByEnrollmentIdAndLessonId(
                        enrollment.getId(), lessonId)
                .orElseGet(() -> LessonProgress.builder()
                        .enrollment(enrollment)
                        .lesson(lesson)
                        .completed(false)
                        .build());

        if (!Boolean.TRUE.equals(progress.getCompleted())) {
            progress.setCompleted(true);
            progress.setCompletedAt(LocalDateTime.now());
            progressRepository.save(progress);
        }

        long totalLessons = lessonRepository.countByModuleCourseId(courseId);

        long completedLessons = progressRepository
                .countByEnrollmentIdAndCompletedTrue(enrollment.getId());

        double percentage = totalLessons == 0
                ? 0.0
                : Math.round(
                        (completedLessons * 10000.0) / totalLessons
                ) / 100.0;

        enrollment.setProgressPercentage(percentage);

        if (completedLessons >= totalLessons && totalLessons > 0) {
            enrollment.setStatus(EnrollmentStatus.COMPLETED);

            if (enrollment.getCompletedAt() == null) {
                enrollment.setCompletedAt(LocalDateTime.now());
            }
        }

        enrollmentRepository.save(enrollment);

        return LessonProgressResponse.builder()
                .id(progress.getId())
                .enrollmentId(enrollment.getId())
                .lessonId(lesson.getId())
                .lessonTitle(lesson.getTitle())
                .completed(progress.getCompleted())
                .completedAt(progress.getCompletedAt())
                .courseProgressPercentage(percentage)
                .build();
    }

    @Override
    @Transactional(readOnly = true)
    public List<LessonProgressResponse> getCourseProgress(
            Long enrollmentId,
            String studentEmail) {

        User student = userRepository.findByEmail(studentEmail)
                .orElseThrow(() ->
                        new IllegalArgumentException("Student not found"));

        if (student.getRole() != UserRole.STUDENT) {
            throw new IllegalArgumentException(
                    "Only students can view their lesson progress");
        }

        Enrollment enrollment = enrollmentRepository.findById(enrollmentId)
                .orElseThrow(() ->
                        new IllegalArgumentException("Enrollment not found"));

        if (!enrollment.getStudent().getId().equals(student.getId())) {
            throw new IllegalArgumentException(
                    "You are not authorized to view this progress");
        }

        Long courseId = enrollment.getCourse().getId();

        List<Lesson> lessons =
                lessonRepository.findByModuleCourseId(courseId);

        return lessons.stream()
                .map(lesson -> {

                    LessonProgress progress = progressRepository
                            .findByEnrollmentIdAndLessonId(
                                    enrollmentId, lesson.getId())
                            .orElse(null);

                    return LessonProgressResponse.builder()
                            .id(progress != null ? progress.getId() : null)
                            .enrollmentId(enrollmentId)
                            .lessonId(lesson.getId())
                            .lessonTitle(lesson.getTitle())
                            .completed(
                                    progress != null &&
                                    Boolean.TRUE.equals(progress.getCompleted()))
                            .completedAt(
                                    progress != null
                                            ? progress.getCompletedAt()
                                            : null)
                            .courseProgressPercentage(
                                    enrollment.getProgressPercentage())
                            .build();
                })
                .toList();
    }
}
