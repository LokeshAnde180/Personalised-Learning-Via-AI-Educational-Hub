package com.edumorph.model;

import jakarta.persistence.*;
import lombok.*;
import org.hibernate.annotations.JdbcTypeCode;
import org.hibernate.type.SqlTypes;

import java.util.Map;

@Entity
@Table(name = "user_events")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class UserEvent {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;
    @Column(name = "event_type", nullable = false, length = 50)
    private String eventType;
    @Column(name = "entity_type", length = 50)
    private String entityType;
    @Column(name = "entity_id", length = 100)
    private String entityId;
    @JdbcTypeCode(SqlTypes.JSON)
    private Map<String, Object> payload;
}
