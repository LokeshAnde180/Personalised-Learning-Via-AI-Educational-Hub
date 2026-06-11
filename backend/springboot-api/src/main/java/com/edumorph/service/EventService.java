package com.edumorph.service;

import com.edumorph.dto.UserEventDTO;
import com.edumorph.model.User;
import com.edumorph.model.UserEvent;
import com.edumorph.repository.UserEventRepository;
import com.edumorph.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class EventService {

    private final UserEventRepository userEventRepository;
    private final UserRepository userRepository;

    public void logEvent(Long userId, UserEventDTO dto) {
        User user = userRepository.findById(userId).orElseThrow(() -> new RuntimeException("User not found"));
        UserEvent event = UserEvent.builder()
                .user(user)
                .eventType(dto.getEventType())
                .entityType(dto.getEntityType())
                .entityId(dto.getEntityId())
                .payload(dto.getPayload())
                .build();
        userEventRepository.save(event);
    }
}
