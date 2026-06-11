package com.edumorph.dto;

import lombok.*;

import java.util.Map;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class UserEventDTO {
    private String eventType;
    private String entityType;
    private String entityId;
    private Map<String, Object> payload;
}
