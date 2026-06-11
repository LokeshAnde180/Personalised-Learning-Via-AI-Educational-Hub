package com.edumorph.controller;

import com.edumorph.dto.CourseDTO;
import com.edumorph.service.CourseService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/courses")
@RequiredArgsConstructor
public class CourseController {

    private final CourseService courseService;

    @GetMapping
    public ResponseEntity<List<CourseDTO>> list(
            @RequestParam(value = "page", defaultValue = "0") int page,
            @RequestParam(value = "size", defaultValue = "20") int size) {
        return ResponseEntity.ok(courseService.list(page, size));
    }

    @GetMapping("/{id}")
    public ResponseEntity<CourseDTO> getById(@PathVariable("id") Long id) {
        return ResponseEntity.ok(courseService.getById(id));
    }

    @GetMapping("/count")
    public ResponseEntity<Long> count() {
        return ResponseEntity.ok(courseService.count());
    }

    @GetMapping("/subject/{subject}")
    public ResponseEntity<List<CourseDTO>> bySubject(@PathVariable("subject") String subject) {
        return ResponseEntity.ok(courseService.findBySubject(subject));
    }
}
