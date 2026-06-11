package com.edumorph.repository;

import com.edumorph.model.UserEvent;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import java.util.List;

public interface UserEventRepository extends JpaRepository<UserEvent, Long> {
    List<UserEvent> findByUserIdOrderByIdDesc(Long userId, org.springframework.data.domain.Pageable pageable);
    void deleteByUser_Id(Long userId);
    @Query("SELECT COUNT(e) FROM UserEvent e WHERE e.eventType = :eventType")
    long countByEventType(String eventType);
    @Query("SELECT COUNT(DISTINCT e.user.id) FROM UserEvent e WHERE e.eventType = :eventType")
    long countDistinctUsersByEventType(String eventType);
}
