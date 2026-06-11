package com.edumorph.dto;

import lombok.*;
import java.time.LocalDateTime;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class EnrollmentDTO {
    private Long id;
    private Long userId;
    private Long courseId; // Numeric PK
    private String courseSlug; // String slug (e.g. 'java-pro')
    private String courseTitle;
    private String completedWeeks; // JSON string
    private Boolean isCompleted;
    private LocalDateTime enrolledAt;
}
