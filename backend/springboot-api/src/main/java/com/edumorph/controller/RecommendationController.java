package com.edumorph.controller;

import com.edumorph.config.JwtConfig;
import com.edumorph.dto.RecommendationDTO;
import com.edumorph.service.RecommendationService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/recommendations")
@RequiredArgsConstructor
public class RecommendationController {

    private final RecommendationService recommendationService;
    private final JwtConfig jwtConfig;

    @GetMapping
    public ResponseEntity<List<RecommendationDTO>> getForUser(
            @RequestHeader("Authorization") String authHeader,
            @RequestParam(value = "top_k", defaultValue = "10") int top_k) {
        String token = authHeader != null && authHeader.startsWith("Bearer ") ? authHeader.substring(7) : null;
        Long userId = token != null ? jwtConfig.getUserIdFromToken(token) : null;
        if (userId == null) return ResponseEntity.status(401).build();
        return ResponseEntity.ok(recommendationService.getForUser(userId, top_k));
    }
}
