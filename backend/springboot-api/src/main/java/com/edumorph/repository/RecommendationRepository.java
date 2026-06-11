package com.edumorph.repository;

import com.edumorph.model.Recommendation;
import com.edumorph.model.Course;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface RecommendationRepository extends JpaRepository<Recommendation, Long> {
    List<Recommendation> findByUserIdOrderByScoreDesc(Long userId, org.springframework.data.domain.Pageable pageable);
    void deleteByUser_Id(Long userId);
    void deleteByCourse(Course course);
}
