package com.edumorph.model;

import jakarta.persistence.*;
import lombok.*;
import org.hibernate.annotations.JdbcTypeCode;
import org.hibernate.type.SqlTypes;

import java.util.Map;

@Entity
@Table(name = "learning_profiles")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class LearningProfile {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @OneToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", unique = true, nullable = false)
    private User user;
    @Column(name = "learning_style")
    private String learningStyle;
    private String goal;
    @JdbcTypeCode(SqlTypes.JSON)
    @Column(name = "diagnostic_score")
    private Map<String, Object> diagnosticScore;
    @Builder.Default
    @Column(name = "onboarding_done")
    private Boolean onboardingDone = false;
}
