package com.edumorph.repository;

import com.edumorph.model.ModelVersion;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

public interface ModelVersionRepository extends JpaRepository<ModelVersion, Long> {
    Optional<ModelVersion> findFirstByOrderByIdDesc();
}
