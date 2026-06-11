package com.edumorph.model;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "courses")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Course {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @Column(name = "course_id", unique = true, nullable = false, length = 50)
    private String courseId;
    @Column(name = "course_title", nullable = false, length = 500)
    private String courseTitle;
    @Column(length = 1000)
    private String url;
    private String subject;
    @Column(length = 100)
    private String level;
    @Column(name = "content_duration", length = 100)
    private String contentDuration;
    @Builder.Default
    @Column(name = "num_lectures")
    private Integer numLectures = 0;
    @Builder.Default
    @Column(name = "num_subscribers")
    private Integer numSubscribers = 0;
    @Builder.Default
    @Column(name = "num_reviews")
    private Integer numReviews = 0;
    @Builder.Default
    @Column(precision = 10, scale = 2)
    private java.math.BigDecimal price = java.math.BigDecimal.ZERO;
    @Builder.Default
    @Column(name = "is_paid")
    private Boolean isPaid = true;
    @Column(name = "published_timestamp", length = 100)
    private String publishedTimestamp;
}
