package com.edumorph.service;

import com.edumorph.dto.CourseDTO;
import com.edumorph.model.Course;
import com.edumorph.repository.CourseRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.PageRequest;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class CourseService {

    private final CourseRepository courseRepository;

    public List<CourseDTO> list(int page, int size) {
        if (size >= 100) {
            return courseRepository.findAll().stream().map(this::toDTO).collect(Collectors.toList());
        }
        return courseRepository.findAll(PageRequest.of(page, size)).getContent().stream()
                .map(this::toDTO).collect(Collectors.toList());
    }

    public CourseDTO getById(Long id) {
        Course c = courseRepository.findById(id).orElseThrow(() -> new RuntimeException("Course not found"));
        return toDTO(c);
    }

    public CourseDTO getByCourseId(String courseId) {
        Course c = courseRepository.findByCourseId(courseId).orElseThrow(() -> new RuntimeException("Course not found"));
        return toDTO(c);
    }

    public List<CourseDTO> findBySubject(String subject) {
        return courseRepository.findBySubject(subject).stream().map(this::toDTO).collect(Collectors.toList());
    }

    public long count() {
        return courseRepository.count();
    }

    private CourseDTO toDTO(Course c) {
        return CourseDTO.builder()
                .id(c.getId())
                .courseId(c.getCourseId())
                .courseTitle(c.getCourseTitle())
                .url(c.getUrl())
                .subject(c.getSubject())
                .level(c.getLevel())
                .contentDuration(c.getContentDuration())
                .numLectures(c.getNumLectures())
                .numSubscribers(c.getNumSubscribers())
                .numReviews(c.getNumReviews())
                .price(c.getPrice())
                .isPaid(c.getIsPaid())
                .build();
    }

    public Course save(Course course) {
        return courseRepository.save(course);
    }

    public boolean existsByCourseId(String courseId) {
        return courseRepository.existsByCourseId(courseId);
    }
}
