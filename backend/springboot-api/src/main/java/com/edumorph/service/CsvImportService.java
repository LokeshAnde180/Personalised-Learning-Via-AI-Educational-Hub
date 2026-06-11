package com.edumorph.service;

import com.edumorph.model.Course;
import com.edumorph.repository.CourseRepository;
import com.opencsv.CSVReader;
import com.opencsv.CSVReaderBuilder;
import com.opencsv.exceptions.CsvException;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.io.InputStreamReader;
import java.io.Reader;
import java.math.BigDecimal;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.List;

@Service
@RequiredArgsConstructor
@Slf4j
public class CsvImportService {

    private final CourseRepository courseRepository;

    @Value("${data.csv.path:}")
    private String defaultCsvPath;

    public int importFromFile(Path path) throws IOException, CsvException {
        try (Reader reader = Files.newBufferedReader(path, StandardCharsets.UTF_8);
                CSVReader csv = new CSVReaderBuilder(reader).withSkipLines(1).build()) {
            List<String[]> rows = csv.readAll();
            int imported = 0;
            for (String[] row : rows) {
                if (row.length < 12)
                    continue;
                String courseId = safe(row[0]);
                if (courseId.isEmpty())
                    continue;
                Course c = courseRepository.findByCourseId(courseId).orElse(null);
                if (c != null) {
                    c.setCourseTitle(safe(row[1]));
                    c.setUrl(safe(row[2]));
                    c.setIsPaid("true".equalsIgnoreCase(safe(row[3])));
                    c.setPrice(parseDecimal(row[4]));
                    c.setNumSubscribers(parseInt(row[5]));
                    c.setNumReviews(parseInt(row[6]));
                    c.setNumLectures(parseInt(row[7]));
                    c.setLevel(safe(row[8]));
                    c.setContentDuration(safe(row[9]));
                    c.setPublishedTimestamp(safe(row[10]));
                    c.setSubject(safe(row[11]));
                } else {
                    c = Course.builder()
                            .courseId(courseId)
                            .courseTitle(safe(row[1]))
                            .url(safe(row[2]))
                            .isPaid("true".equalsIgnoreCase(safe(row[3])))
                            .price(parseDecimal(row[4]))
                            .numSubscribers(parseInt(row[5]))
                            .numReviews(parseInt(row[6]))
                            .numLectures(parseInt(row[7]))
                            .level(safe(row[8]))
                            .contentDuration(safe(row[9]))
                            .publishedTimestamp(safe(row[10]))
                            .subject(safe(row[11]))
                            .build();
                }
                courseRepository.save(c);
                imported++;
            }
            log.info("Imported {} courses from {}", imported, path);
            return imported;
        }
    }

    public int importFromMultipart(MultipartFile file) throws IOException, CsvException {
        try (Reader reader = new InputStreamReader(file.getInputStream(), StandardCharsets.UTF_8);
                CSVReader csv = new CSVReaderBuilder(reader).withSkipLines(1).build()) {
            List<String[]> rows = csv.readAll();
            int imported = 0;
            for (String[] row : rows) {
                if (row.length < 12)
                    continue;
                String courseId = safe(row[0]);
                if (courseId.isEmpty())
                    continue;
                Course c = courseRepository.findByCourseId(courseId).orElse(null);
                if (c != null) {
                    c.setCourseTitle(safe(row[1]));
                    c.setUrl(safe(row[2]));
                    c.setIsPaid("true".equalsIgnoreCase(safe(row[3])));
                    c.setPrice(parseDecimal(row[4]));
                    c.setNumSubscribers(parseInt(row[5]));
                    c.setNumReviews(parseInt(row[6]));
                    c.setNumLectures(parseInt(row[7]));
                    c.setLevel(safe(row[8]));
                    c.setContentDuration(safe(row[9]));
                    c.setPublishedTimestamp(safe(row[10]));
                    c.setSubject(safe(row[11]));
                } else {
                    c = Course.builder()
                            .courseId(courseId)
                            .courseTitle(safe(row[1]))
                            .url(safe(row[2]))
                            .isPaid("true".equalsIgnoreCase(safe(row[3])))
                            .price(parseDecimal(row[4]))
                            .numSubscribers(parseInt(row[5]))
                            .numReviews(parseInt(row[6]))
                            .numLectures(parseInt(row[7]))
                            .level(safe(row[8]))
                            .contentDuration(safe(row[9]))
                            .publishedTimestamp(safe(row[10]))
                            .subject(safe(row[11]))
                            .build();
                }
                courseRepository.save(c);
                imported++;
            }
            log.info("Imported {} courses from upload", imported);
            return imported;
        }
    }

    public Path getDefaultCsvPath() {
        if (defaultCsvPath == null || defaultCsvPath.isEmpty())
            return null;
        Path p = Path.of(defaultCsvPath);
        if (!p.isAbsolute())
            p = Path.of(System.getProperty("user.dir")).resolve(defaultCsvPath);
        return Files.exists(p) ? p : null;
    }

    private static String safe(String s) {
        return s == null ? "" : s.trim();
    }

    private static int parseInt(String s) {
        try {
            return Integer.parseInt(safe(s));
        } catch (NumberFormatException e) {
            return 0;
        }
    }

    private static BigDecimal parseDecimal(String s) {
        try {
            return new BigDecimal(safe(s));
        } catch (Exception e) {
            return BigDecimal.ZERO;
        }
    }
}
