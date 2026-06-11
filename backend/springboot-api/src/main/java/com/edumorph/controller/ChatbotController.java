package com.edumorph.controller;

import com.edumorph.config.JwtConfig;
import com.edumorph.service.AIProxyService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/chat")
@RequiredArgsConstructor
public class ChatbotController {

    private final AIProxyService aiProxyService;
    private final JwtConfig jwtConfig;

    @PostMapping
    public ResponseEntity<Map<String, String>> chat(
            @RequestHeader("Authorization") String authHeader,
            @RequestBody Map<String, String> body) {
        String token = authHeader != null && authHeader.startsWith("Bearer ") ? authHeader.substring(7) : null;
        Long userId = token != null ? jwtConfig.getUserIdFromToken(token) : null;
        if (userId == null) return ResponseEntity.status(401).body(Map.of("reply", "Please log in."));
        String message = body.getOrDefault("message", "");
        String reply = aiProxyService.chat(userId, message);
        return ResponseEntity.ok(Map.of("reply", reply));
    }
}
