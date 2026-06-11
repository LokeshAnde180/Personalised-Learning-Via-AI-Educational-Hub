package com.edumorph.repository;

import com.edumorph.model.LearningProfile;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

public interface LearningProfileRepository extends JpaRepository<LearningProfile, Long> {
    Optional<LearningProfile> findByUser_Id(Long userId);
    void deleteByUser_Id(Long userId);
}
