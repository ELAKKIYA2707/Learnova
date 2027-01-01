
package com.learnova.dto;

import lombok.*;

import java.time.LocalDateTime;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class LessonProgressResponse {

    private Long id;

    private Long enrollmentId;

    private Long lessonId;

    private String lessonTitle;

    private Boolean completed;

    private LocalDateTime completedAt;

    private Double courseProgressPercentage;
}
