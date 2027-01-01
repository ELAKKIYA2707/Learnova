
package com.learnova.util;

import com.learnova.dto.CourseResponse;
import com.learnova.entity.Course;

public final class CourseMapper {

    private CourseMapper() {
    }

    public static CourseResponse toResponse(Course course) {

        return new CourseResponse(
                course.getId(),
                course.getTitle(),
                course.getSlug(),
                course.getDescription(),
                course.getThumbnailUrl(),
                course.getPrice(),
                course.getLevel(),
                course.getStatus(),

                course.getCategory() != null
                        ? course.getCategory().getId() : null,

                course.getCategory() != null
                        ? course.getCategory().getName() : null,

                course.getInstructor() != null
                        ? course.getInstructor().getId() : null,

                course.getInstructor() != null
                        ? course.getInstructor().getFullName() : null,

                course.getCreatedAt(),
                course.getUpdatedAt()
        );
    }
}
