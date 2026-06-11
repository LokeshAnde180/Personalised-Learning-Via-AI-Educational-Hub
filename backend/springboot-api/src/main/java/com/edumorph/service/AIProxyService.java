package com.edumorph.service;

import com.edumorph.dto.RecommendationDTO;
import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.*;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.util.Collections;
import java.util.List;
import java.util.Map;

@Service
@RequiredArgsConstructor
@Slf4j
public class AIProxyService {

    @Value("${ai.engine.base-url:http://localhost:8000}")
    private String aiBaseUrl;

    private final RestTemplate restTemplate = new RestTemplate();
    private final ObjectMapper objectMapper = new ObjectMapper();

    public List<RecommendationDTO> getRecommendations(Long userId, int topK) {
        try {
            String url = aiBaseUrl + "/recommend?user_id=" + userId + "&top_k=" + topK;
            ResponseEntity<String> res = restTemplate.getForEntity(url, String.class);
            if (res.getStatusCode().is2xxSuccessful() && res.getBody() != null) {
                List<Map<String, Object>> list = objectMapper.readValue(res.getBody(), new TypeReference<>() {
                });
                return list.stream().map(m -> {
                    Object cid = m.get("course_id");
                    String courseIdStr = cid != null ? cid.toString() : null;
                    return RecommendationDTO.builder()
                            .courseIdStr(courseIdStr)
                            .courseTitle((String) m.get("course_title"))
                            .subject((String) m.get("subject"))
                            .score(m.get("score") != null ? new java.math.BigDecimal(m.get("score").toString()) : null)
                            .reasonCodes(m.get("reason_codes") instanceof List<?>
                                    ? ((List<?>) m.get("reason_codes")).stream().map(Object::toString).toList()
                                    : null)
                            .explanationText((String) m.get("explanation"))
                            .build();
                }).toList();
            }
        } catch (Exception e) {
            log.warn("AI recommend failed: {}", e.getMessage());
        }
        return Collections.emptyList();
    }

    public String chat(Long userId, String message) {
        try {
            String url = aiBaseUrl + "/chat";
            Map<String, Object> body = Map.of("user_id", userId, "message", message);
            HttpHeaders headers = new HttpHeaders();
            headers.setContentType(MediaType.APPLICATION_JSON);
            ResponseEntity<String> res = restTemplate.exchange(url, HttpMethod.POST, new HttpEntity<>(body, headers),
                    String.class);
            if (res.getStatusCode().is2xxSuccessful() && res.getBody() != null) {
                Map<String, Object> map = objectMapper.readValue(res.getBody(), new TypeReference<>() {
                });
                return (String) map.getOrDefault("reply", "I'm sorry, I couldn't process that.");
            }
        } catch (Exception e) {
            log.warn("AI chat failed: {}", e.getMessage());
        }
        return "AI tutor is temporarily unavailable. Please try again.";
    }

    public Map<String, Object> getModelStatus() {
        try {
            String url = aiBaseUrl + "/model/status";
            ResponseEntity<String> res = restTemplate.getForEntity(url, String.class);
            if (res.getStatusCode().is2xxSuccessful() && res.getBody() != null)
                return objectMapper.readValue(res.getBody(), new TypeReference<>() {
                });
        } catch (Exception e) {
            log.warn("AI model status failed: {}", e.getMessage());
        }
        return Map.of("status", "UNKNOWN", "accuracy", 0, "version", "N/A");
    }

    public Map<String, Object> triggerTrain() {
        try {
            String url = aiBaseUrl + "/train";
            ResponseEntity<String> res = restTemplate.postForEntity(url, null, String.class);
            if (res.getStatusCode().is2xxSuccessful() && res.getBody() != null)
                return objectMapper.readValue(res.getBody(), new TypeReference<>() {
                });
        } catch (Exception e) {
            log.warn("AI train failed: {}", e.getMessage());
        }
        return Map.of("status", "FAILED", "message", "Training could not be started.");
    }
}
