package com.learnova.entity;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "lessons")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Lesson {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 200)
    private String title;

    @Column(length = 2000)
    private String description;

    @Column(name = "video_url", length = 1000)
    private String videoUrl;

    @Column(name = "resource_url", length = 1000)
    private String resourceUrl;

    @Column(nullable = false)
    @Builder.Default
    private Integer durationMinutes = 0;

    @Column(name = "lesson_order", nullable = false)
    private Integer lessonOrder;

    @Column(name = "is_preview", nullable = false)
    @Builder.Default
    private Boolean preview = false;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "module_id", nullable = false)
    private CourseModule module;

    @Column(name = "created_at", nullable = false, updatable = false)
    private LocalDateTime createdAt;

    @PrePersist
    protected void onCreate() {
        createdAt = LocalDateTime.now();
    }
}
