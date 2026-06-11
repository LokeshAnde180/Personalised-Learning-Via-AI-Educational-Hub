package com.edumorph.dto;

import lombok.*;

import java.math.BigDecimal;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class CourseDTO {
    private Long id;
    private String courseId;
    private String courseTitle;
    private String url;
    private String subject;
    private String level;
    private String contentDuration;
    private Integer numLectures;
    private Integer numSubscribers;
    private Integer numReviews;
    private BigDecimal price;
    private Boolean isPaid;
}
