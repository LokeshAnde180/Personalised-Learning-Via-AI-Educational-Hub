package com.edumorph.repository;

import com.edumorph.model.Enrollment;
import com.edumorph.model.User;
import com.edumorph.model.Course;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import java.util.List;
import java.util.Optional;

public interface EnrollmentRepository extends JpaRepository<Enrollment, Long> {
    List<Enrollment> findByUser(User user);
    Optional<Enrollment> findByUserAndCourse(User user, Course course);
    long countByCourse(Course course);
    long countByUser(User user);
    long countByUserAndIsCompleted(User user, Boolean isCompleted);
    long countByIsCompleted(Boolean isCompleted);
    void deleteByUser(User user);
    void deleteByCourse(Course course);
    @Query("SELECT COUNT(DISTINCT e.user.id) FROM Enrollment e")
    long countDistinctUsers();
}
