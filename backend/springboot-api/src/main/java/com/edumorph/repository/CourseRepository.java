package com.edumorph.repository;

import com.edumorph.model.Course;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.Optional;

public interface CourseRepository extends JpaRepository<Course, Long> {
    Optional<Course> findByCourseId(String courseId);
    List<Course> findBySubject(String subject);
    boolean existsByCourseId(String courseId);
    long countBySubjectIn(List<String> subjects);
}
