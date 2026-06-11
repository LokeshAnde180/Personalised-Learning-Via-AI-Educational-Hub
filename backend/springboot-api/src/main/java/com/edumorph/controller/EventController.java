package com.edumorph.controller;

import com.edumorph.config.JwtConfig;
import com.edumorph.dto.UserEventDTO;
import com.edumorph.service.EventService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/events")
@RequiredArgsConstructor
public class EventController {

    private final EventService eventService;
    private final JwtConfig jwtConfig;

    @PostMapping
    public ResponseEntity<Map<String, String>> log(
            @RequestHeader("Authorization") String authHeader,
            @RequestBody UserEventDTO dto) {
        String token = authHeader != null && authHeader.startsWith("Bearer ") ? authHeader.substring(7) : null;
        Long userId = token != null ? jwtConfig.getUserIdFromToken(token) : null;
        if (userId == null) return ResponseEntity.status(401).body(Map.of("error", "Unauthorized"));
        eventService.logEvent(userId, dto);
        return ResponseEntity.ok(Map.of("status", "ok"));
    }
}
