package com.edumorph.service;

import com.edumorph.dto.EnrollmentDTO;
import com.edumorph.model.Course;
import com.edumorph.model.Enrollment;
import com.edumorph.model.User;
import com.edumorph.repository.CourseRepository;
import com.edumorph.repository.EnrollmentRepository;
import com.edumorph.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class EnrollmentService {

        private final EnrollmentRepository enrollmentRepository;
        private final UserRepository userRepository;
        private final CourseRepository courseRepository;

        @Transactional
        public EnrollmentDTO enrollBySlug(Long userId, String courseSlug) {
                User user = userRepository.findById(userId).orElseThrow(() -> new RuntimeException("User not found"));
                Course course = courseRepository.findByCourseId(courseSlug)
                                .orElseThrow(() -> new RuntimeException("Course not found in database: " + courseSlug
                                                + ". Please run Admin -> Import Default Data or wait for system sync."));

                Enrollment enrollment = enrollmentRepository.findByUserAndCourse(user, course)
                                .orElseGet(() -> Enrollment.builder()
                                                .user(user)
                                                .course(course)
                                                .completedWeeks("[]")
                                                .isCompleted(false)
                                                .enrolledAt(LocalDateTime.now())
                                                .updatedAt(LocalDateTime.now())
                                                .build());

                return toDTO(enrollmentRepository.save(enrollment));
        }

        @Transactional
        public EnrollmentDTO updateProgressBySlug(Long userId, String courseSlug, String completedWeeks,
                        boolean isCompleted) {
                User user = userRepository.findById(userId).orElseThrow(() -> new RuntimeException("User not found"));
                Course course = courseRepository.findByCourseId(courseSlug)
                                .orElseThrow(() -> new RuntimeException("Course not found"));

                Enrollment enrollment = enrollmentRepository.findByUserAndCourse(user, course)
                                .orElseThrow(() -> new RuntimeException("Enrollment not found"));

                enrollment.setCompletedWeeks(completedWeeks);
                enrollment.setIsCompleted(isCompleted);
                enrollment.setUpdatedAt(LocalDateTime.now());

                return toDTO(enrollmentRepository.save(enrollment));
        }

        public List<EnrollmentDTO> getMyEnrollments(Long userId) {
                User user = userRepository.findById(userId).orElseThrow(() -> new RuntimeException("User not found"));
                return enrollmentRepository.findByUser(user).stream()
                                .map(this::toDTO)
                                .collect(Collectors.toList());
        }

        public long getSubscriberCountBySlug(String courseSlug) {
                Course course = courseRepository.findByCourseId(courseSlug)
                                .orElseThrow(() -> new RuntimeException("Course not found"));
                return enrollmentRepository.countByCourse(course);
        }

        private EnrollmentDTO toDTO(Enrollment e) {
                return EnrollmentDTO.builder()
                                .id(e.getId())
                                .userId(e.getUser().getId())
                                .courseId(e.getCourse().getId())
                                .courseSlug(e.getCourse().getCourseId())
                                .courseTitle(e.getCourse().getCourseTitle())
                                .completedWeeks(e.getCompletedWeeks())
                                .isCompleted(e.getIsCompleted())
                                .enrolledAt(e.getEnrolledAt())
                                .build();
        }
}
