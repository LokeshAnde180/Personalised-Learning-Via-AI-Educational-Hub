package com.edumorph.dto;

import lombok.*;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class StudentPerformanceDTO {
    private Long studentId;
    private String fullName;
    private String email;
    private long totalEnrollments;
    private long completedEnrollments;
    private double progressPercent;
}
