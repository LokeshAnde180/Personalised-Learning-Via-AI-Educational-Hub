package com.edumorph.model;

import jakarta.persistence.*;
import lombok.*;
import org.hibernate.annotations.JdbcTypeCode;
import org.hibernate.type.SqlTypes;

import java.math.BigDecimal;
import java.util.Map;

@Entity
@Table(name = "model_versions")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ModelVersion {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @Column(name = "version_tag", nullable = false, length = 100)
    private String versionTag;
    @Column(precision = 5, scale = 4)
    private BigDecimal accuracy;
    @Column(length = 50)
    private String status;
    @JdbcTypeCode(SqlTypes.JSON)
    private Map<String, Object> metadata;
}
