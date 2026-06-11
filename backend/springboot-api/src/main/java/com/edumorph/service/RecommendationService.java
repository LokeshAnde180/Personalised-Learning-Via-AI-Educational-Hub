package com.edumorph.service;

import com.edumorph.dto.RecommendationDTO;
import com.edumorph.model.Course;
import com.edumorph.model.Recommendation;
import com.edumorph.model.User;
import com.edumorph.repository.CourseRepository;
import com.edumorph.repository.RecommendationRepository;
import com.edumorph.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.PageRequest;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class RecommendationService {

    private final AIProxyService aiProxyService;
    private final UserRepository userRepository;
    private final CourseRepository courseRepository;
    private final RecommendationRepository recommendationRepository;

    public List<RecommendationDTO> getForUser(Long userId, int topK) {
        List<RecommendationDTO> fromAI = aiProxyService.getRecommendations(userId, topK);
        User user = userRepository.findById(userId).orElse(null);
        if (user == null)
            return getFallbackRecommendations(userId, topK);
        for (RecommendationDTO dto : fromAI) {
            Course course = null;
            if (dto.getCourseIdStr() != null)
                course = courseRepository.findByCourseId(dto.getCourseIdStr()).orElse(null);
            if (course == null && dto.getCourseId() != null)
                course = courseRepository.findById(dto.getCourseId()).orElse(null);
            if (course != null)
                saveRecommendation(user, course, dto.getScore(), dto.getReasonCodes(), dto.getExplanationText());
            if (course != null && dto.getCourseId() == null)
                dto.setCourseId(course.getId());
        }
        return fromAI.isEmpty() ? getFallbackRecommendations(userId, topK) : fromAI;
    }

    private void saveRecommendation(User user, Course course, BigDecimal score, List<String> reasonCodes,
            String explanationText) {
        Recommendation r = Recommendation.builder()
                .user(user)
                .course(course)
                .score(score)
                .reasonCodes(reasonCodes)
                .explanationText(explanationText)
                .build();
        recommendationRepository.save(r);
    }

    private List<RecommendationDTO> getFallbackRecommendations(Long userId, int topK) {
        return courseRepository.findAll(PageRequest.of(0, topK)).stream()
                .map(c -> RecommendationDTO.builder()
                        .courseId(c.getId())
                        .courseTitle(c.getCourseTitle())
                        .subject(c.getSubject())
                        .score(BigDecimal.valueOf(0.8))
                        .reasonCodes(List.of("popular", "cold_start"))
                        .explanationText("Recommended based on popularity (cold start).")
                        .build())
                .collect(Collectors.toList());
    }
}
