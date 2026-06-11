package com.edumorph.dto;

import lombok.*;

import java.math.BigDecimal;
import java.util.List;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class RecommendationDTO {
    private Long courseId;   // DB id (set after lookup)
    private String courseIdStr;  // CSV course_id from AI
    private String courseTitle;
    private String subject;
    private BigDecimal score;
    private List<String> reasonCodes;
    private String explanationText;
}
