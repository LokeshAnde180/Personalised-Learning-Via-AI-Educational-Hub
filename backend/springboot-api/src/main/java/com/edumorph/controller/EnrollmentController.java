package com.edumorph.controller;

import com.edumorph.dto.EnrollmentDTO;
import com.edumorph.model.User;
import com.edumorph.repository.UserRepository;
import com.edumorph.service.EnrollmentService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.security.Principal;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/enrollments")
@RequiredArgsConstructor
public class EnrollmentController {

    private final EnrollmentService enrollmentService;
    private final UserRepository userRepository;

    @PostMapping("/enroll/{courseSlug}")
    public ResponseEntity<EnrollmentDTO> enroll(@PathVariable("courseSlug") String courseSlug, Principal principal) {
        User user = userRepository.findByEmail(principal.getName()).orElseThrow();
        return ResponseEntity.ok(enrollmentService.enrollBySlug(user.getId(), courseSlug));
    }

    @PostMapping("/progress/{courseSlug}")
    public ResponseEntity<EnrollmentDTO> updateProgress(
            @PathVariable("courseSlug") String courseSlug,
            @RequestBody Map<String, Object> payload,
            Principal principal) {
        User user = userRepository.findByEmail(principal.getName()).orElseThrow();
        String completedWeeks = (String) payload.get("completedWeeks");
        boolean isCompleted = (boolean) payload.get("isCompleted");
        return ResponseEntity
                .ok(enrollmentService.updateProgressBySlug(user.getId(), courseSlug, completedWeeks, isCompleted));
    }

    @GetMapping("/my-courses")
    public ResponseEntity<List<EnrollmentDTO>> getMyEnrollments(Principal principal) {
        User user = userRepository.findByEmail(principal.getName()).orElseThrow();
        return ResponseEntity.ok(enrollmentService.getMyEnrollments(user.getId()));
    }

    @GetMapping("/stats/{courseSlug}")
    public ResponseEntity<Long> getSubscriberCount(@PathVariable("courseSlug") String courseSlug) {
        return ResponseEntity.ok(enrollmentService.getSubscriberCountBySlug(courseSlug));
    }
}
