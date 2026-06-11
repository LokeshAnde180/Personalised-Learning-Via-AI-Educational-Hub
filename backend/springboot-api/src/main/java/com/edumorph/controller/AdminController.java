package com.edumorph.controller;

import com.edumorph.model.User;
import com.edumorph.model.Course;
import com.edumorph.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import com.edumorph.service.AIProxyService;

import java.util.Comparator;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/admin")
@RequiredArgsConstructor
public class AdminController {

    private final AIProxyService aiProxyService;
    private final UserRepository userRepository;
    private final UserEventRepository userEventRepository;
    private final EnrollmentRepository enrollmentRepository;
    private final LearningProfileRepository learningProfileRepository;
    private final RecommendationRepository recommendationRepository;
    private final CourseRepository courseRepository;

    @GetMapping("/model/status")
    public ResponseEntity<Map<String, Object>> modelStatus() {
        return ResponseEntity.ok(aiProxyService.getModelStatus());
    }

    @PostMapping("/model/train")
    public ResponseEntity<Map<String, Object>> triggerTrain() {
        return ResponseEntity.ok(aiProxyService.triggerTrain());
    }

    @GetMapping("/users")
    public ResponseEntity<Map<String, Object>> getUsers() {
        List<User> all = userRepository.findAll();
        long loggedInCount = userEventRepository.countDistinctUsersByEventType("LOGIN");
        List<Map<String, Object>> users = all.stream()
                .map(u -> Map.<String, Object>of(
                        "id", u.getId(),
                        "email", u.getEmail() != null ? u.getEmail() : "",
                        "fullName", u.getFullName() != null ? u.getFullName() : "",
                        "role", u.getRole() != null ? u.getRole().getName() : ""
                ))
                .collect(Collectors.toList());
        return ResponseEntity.ok(Map.of(
                "totalUsers", all.size(),
                "loggedInCount", loggedInCount,
                "users", users
        ));
    }

    @DeleteMapping("/users/{id}")
    public ResponseEntity<?> deleteUser(@PathVariable Long id, Authentication authentication) {
        User toDelete = userRepository.findById(id).orElse(null);
        if (toDelete == null)
            return ResponseEntity.notFound().build();

        // Our JWT filter stores principal as the email String; use Authentication.getName()
        String currentEmail = (authentication != null) ? authentication.getName() : null;
        if (currentEmail == null || currentEmail.isBlank()) {
            return ResponseEntity.status(401).body(Map.of("error", "Unauthorized"));
        }

        User current = userRepository.findByEmail(currentEmail).orElse(null);
        if (current != null && current.getId().equals(id))
            return ResponseEntity.badRequest().body(Map.of("error", "You cannot delete your own account"));
        enrollmentRepository.deleteByUser(toDelete);
        learningProfileRepository.deleteByUser_Id(id);
        userEventRepository.deleteByUser_Id(id);
        recommendationRepository.deleteByUser_Id(id);
        userRepository.delete(toDelete);
        return ResponseEntity.ok().build();
    }

    @GetMapping("/courses")
    public ResponseEntity<Map<String, Object>> getCourses() {
        List<Course> all = courseRepository.findAll();
        List<Map<String, Object>> courses = all.stream()
                .sorted(Comparator.comparing((Course c) -> c.getCourseTitle() != null ? c.getCourseTitle() : ""))
                .map(c -> Map.<String, Object>of(
                        "id", c.getId(),
                        "courseId", c.getCourseId() != null ? c.getCourseId() : "",
                        "courseTitle", c.getCourseTitle() != null ? c.getCourseTitle() : "",
                        "subject", c.getSubject() != null ? c.getSubject() : "",
                        "level", c.getLevel() != null ? c.getLevel() : ""
                ))
                .collect(Collectors.toList());
        return ResponseEntity.ok(Map.of(
                "totalCourses", all.size(),
                "courses", courses
        ));
    }

    @DeleteMapping("/courses/{courseId}")
    public ResponseEntity<?> deleteCourse(@PathVariable String courseId) {
        Course toDelete = courseRepository.findByCourseId(courseId).orElse(null);
        if (toDelete == null) {
            return ResponseEntity.notFound().build();
        }

        enrollmentRepository.deleteByCourse(toDelete);
        recommendationRepository.deleteByCourse(toDelete);
        courseRepository.delete(toDelete);
        return ResponseEntity.ok(Map.of("deleted", courseId));
    }
}
