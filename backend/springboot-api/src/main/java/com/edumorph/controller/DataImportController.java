package com.edumorph.controller;

import com.edumorph.repository.CourseRepository;
import com.edumorph.service.CsvImportService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.nio.file.Path;
import java.util.Map;

@RestController
@RequestMapping("/admin/import")
public class DataImportController {

    private final CsvImportService csvImportService;
    private final com.edumorph.config.DataLoader dataLoader;
    private final CourseRepository courseRepository;

    public DataImportController(
            CsvImportService csvImportService,
            com.edumorph.config.DataLoader dataLoader,
            CourseRepository courseRepository) {
        this.csvImportService = csvImportService;
        this.dataLoader = dataLoader;
        this.courseRepository = courseRepository;
    }

    @PostMapping("/csv")
    public ResponseEntity<Map<String, Object>> uploadCsv(@RequestParam("file") MultipartFile file) {
        try {
            int imported = csvImportService.importFromMultipart(file);
            return ResponseEntity.ok(Map.of("imported", imported, "status", "ok"));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage(), "imported", 0));
        }
    }

    @PostMapping("/csv/default")
    public ResponseEntity<Map<String, Object>> importDefault() {
        try {
            Path defaultCsv = csvImportService.getDefaultCsvPath();
            if (defaultCsv != null) {
                int imported = csvImportService.importFromFile(defaultCsv);
                return ResponseEntity.ok(Map.of(
                        "imported", imported,
                        "source", defaultCsv.toString(),
                        "status", "ok"));
            }

            long before = courseRepository.count();
            dataLoader.run();
            long after = courseRepository.count();
            int imported = (int) Math.max(0, after - before);
            return ResponseEntity.ok(Map.of(
                    "imported", imported,
                    "source", "DataLoader.seedCourses()",
                    "status", "ok",
                    "message", "Default CSV not configured/found; seeded hardcoded courses instead"));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage(), "imported", 0));
        }
    }
}
