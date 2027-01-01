package com.learnova.dto;

import com.learnova.enums.EnrollmentStatus;
import lombok.*;
import java.time.LocalDateTime;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class EnrollmentResponse {

    private Long id;
    private Long courseId;
    private String courseTitle;
    private String courseThumbnail;
    private String instructorName;
    private LocalDateTime enrolledAt;
    private EnrollmentStatus status;
    private Double progressPercentage;
    private LocalDateTime completedAt;
}