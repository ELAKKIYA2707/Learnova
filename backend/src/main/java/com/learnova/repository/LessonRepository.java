
package com.learnova.repository;

import com.learnova.entity.Lesson;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface LessonRepository extends JpaRepository<Lesson, Long> {

    List<Lesson> findByModuleIdOrderByLessonOrderAsc(Long moduleId);

    List<Lesson> findByModuleCourseId(Long courseId);

    long countByModuleCourseId(Long courseId);
}
