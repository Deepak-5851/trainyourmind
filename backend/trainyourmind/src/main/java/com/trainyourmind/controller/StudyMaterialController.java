// backend/src/main/java/com/trainyourmind/controller/StudyMaterialController.java

package com.trainyourmind.controller;

import com.trainyourmind.dto.StudyMaterialDTO;
import com.trainyourmind.dto.ErrorResponse;
import com.trainyourmind.model.ContentType;
import com.trainyourmind.model.DifficultyLevel;
import com.trainyourmind.service.StudyMaterialService;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.core.io.Resource;
import org.springframework.core.io.UrlResource;
import org.springframework.http.HttpHeaders;

import java.io.IOException;
import java.net.URLEncoder;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;

@RestController
@RequestMapping("/api/study-materials")
@CrossOrigin(origins = "http://localhost:3000")
public class StudyMaterialController {

    private final StudyMaterialService studyMaterialService;
    private final String UPLOAD_DIR = "uploads/study-materials/";

    public StudyMaterialController(StudyMaterialService studyMaterialService) {
        this.studyMaterialService = studyMaterialService;
    }

    @GetMapping
    public ResponseEntity<Page<StudyMaterialDTO>> getAllStudyMaterials(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size,
            @RequestParam(defaultValue = "id") String sortBy,
            @RequestParam(defaultValue = "asc") String sortDirection) {

        Sort sort = sortDirection.equalsIgnoreCase("desc")
                ? Sort.by(sortBy).descending()
                : Sort.by(sortBy).ascending();
        Pageable pageable = PageRequest.of(page, size, sort);
        Page<StudyMaterialDTO> materials = studyMaterialService.getAllStudyMaterials(pageable);
        return ResponseEntity.ok(materials);
    }

    @GetMapping("/active")
    public ResponseEntity<Page<StudyMaterialDTO>> getActiveStudyMaterials(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {

        Pageable pageable = PageRequest.of(page, size);
        Page<StudyMaterialDTO> materials = studyMaterialService.getActiveStudyMaterials(pageable);
        return ResponseEntity.ok(materials);
    }

    @GetMapping("/{id}")
    public ResponseEntity<?> getStudyMaterialById(@PathVariable Long id) {
        try {
            StudyMaterialDTO material = studyMaterialService.getStudyMaterialById(id);
            return ResponseEntity.ok(material);
        } catch (Exception e) {
            return ResponseEntity
                    .status(HttpStatus.NOT_FOUND)
                    .body(new ErrorResponse(HttpStatus.NOT_FOUND.value(), e.getMessage()));
        }
    }

    @GetMapping("/category/{categoryId}")
    public ResponseEntity<Page<StudyMaterialDTO>> getStudyMaterialsByCategory(
            @PathVariable Long categoryId,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {

        Pageable pageable = PageRequest.of(page, size);
        Page<StudyMaterialDTO> materials = studyMaterialService.getStudyMaterialsByCategory(categoryId, pageable);
        return ResponseEntity.ok(materials);
    }

    @GetMapping("/category/{categoryId}/free")
    public ResponseEntity<Page<StudyMaterialDTO>> getFreeStudyMaterialsByCategory(
            @PathVariable Long categoryId,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {

        Pageable pageable = PageRequest.of(page, size);
        Page<StudyMaterialDTO> materials = studyMaterialService.getFreeStudyMaterialsByCategory(categoryId, pageable);
        return ResponseEntity.ok(materials);
    }

    @GetMapping("/category/{categoryId}/premium")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Page<StudyMaterialDTO>> getPremiumStudyMaterialsByCategory(
            @PathVariable Long categoryId,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {

        Pageable pageable = PageRequest.of(page, size);
        Page<StudyMaterialDTO> materials = studyMaterialService.getPremiumStudyMaterialsByCategory(categoryId, pageable);
        return ResponseEntity.ok(materials);
    }

    @GetMapping("/search")
    public ResponseEntity<Page<StudyMaterialDTO>> searchStudyMaterials(
            @RequestParam String keyword,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {

        Pageable pageable = PageRequest.of(page, size);
        Page<StudyMaterialDTO> materials = studyMaterialService.searchStudyMaterials(keyword, pageable);
        return ResponseEntity.ok(materials);
    }

    @GetMapping("/popular")
    public ResponseEntity<Page<StudyMaterialDTO>> getPopularStudyMaterials(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {

        Pageable pageable = PageRequest.of(page, size);
        Page<StudyMaterialDTO> materials = studyMaterialService.getPopularStudyMaterials(pageable);
        return ResponseEntity.ok(materials);
    }

    @GetMapping("/recent")
    public ResponseEntity<Page<StudyMaterialDTO>> getRecentStudyMaterials(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {

        Pageable pageable = PageRequest.of(page, size);
        Page<StudyMaterialDTO> materials = studyMaterialService.getRecentStudyMaterials(pageable);
        return ResponseEntity.ok(materials);
    }

    @GetMapping("/difficulty/{difficulty}")
    public ResponseEntity<Page<StudyMaterialDTO>> getStudyMaterialsByDifficulty(
            @PathVariable String difficulty,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {

        Pageable pageable = PageRequest.of(page, size);
        Page<StudyMaterialDTO> materials = studyMaterialService.getStudyMaterialsByDifficulty(difficulty, pageable);
        return ResponseEntity.ok(materials);
    }

    @PostMapping(value = "/upload", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> uploadPDF(
            @RequestParam("file") MultipartFile file,
            @RequestParam("title") String title,
            @RequestParam(value = "description", required = false, defaultValue = "") String description,
            @RequestParam("categoryId") Long categoryId,
            @RequestParam(value = "durationMinutes", required = false, defaultValue = "30") Integer durationMinutes,
            @RequestParam(value = "difficultyLevel", required = false, defaultValue = "INTERMEDIATE") String difficultyLevel,
            @RequestParam(value = "isPremium", required = false, defaultValue = "false") Boolean isPremium) {

        System.out.println("=== UPLOAD REQUEST RECEIVED ===");
        System.out.println("File name: " + file.getOriginalFilename());
        System.out.println("File size: " + file.getSize());
        System.out.println("Title: " + title);
        System.out.println("Category ID: " + categoryId);

        try {
            // Validate file
            if (file.isEmpty()) {
                return ResponseEntity.badRequest()
                        .body(new ErrorResponse(400, "Please select a file to upload"));
            }

            // Validate file type
            String contentType = file.getContentType();
            if (contentType == null || !contentType.equals("application/pdf")) {
                return ResponseEntity.badRequest()
                        .body(new ErrorResponse(400, "Only PDF files are allowed"));
            }

            // Validate file size (max 50MB)
            if (file.getSize() > 50 * 1024 * 1024) {
                return ResponseEntity.badRequest()
                        .body(new ErrorResponse(400, "File size must be less than 50MB"));
            }

            // Create DTO
            StudyMaterialDTO materialDTO = new StudyMaterialDTO();
            materialDTO.setTitle(title);
            materialDTO.setDescription(description);
            materialDTO.setCategoryId(categoryId);
            materialDTO.setContentType(ContentType.PDF);
            materialDTO.setDurationMinutes(durationMinutes);
            materialDTO.setDifficultyLevel(DifficultyLevel.valueOf(difficultyLevel.toUpperCase()));
            materialDTO.setIsPremium(isPremium);
            materialDTO.setIsActive(true);
            materialDTO.setViewsCount(0L);

            // Save to database
            StudyMaterialDTO saved = studyMaterialService.createStudyMaterial(materialDTO, file);
            System.out.println("Upload successful! Material ID: " + saved.getId());

            return ResponseEntity.status(HttpStatus.CREATED).body(saved);

        } catch (Exception e) {
            System.err.println("Upload error: " + e.getMessage());
            e.printStackTrace();
            return ResponseEntity
                    .status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(new ErrorResponse(500, "Upload failed: " + e.getMessage()));
        }
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> updateStudyMaterial(
            @PathVariable Long id,
            @RequestPart("material") StudyMaterialDTO materialDTO,
            @RequestPart(value = "file", required = false) MultipartFile file) {
        try {
            StudyMaterialDTO updated = studyMaterialService.updateStudyMaterial(id, materialDTO, file);
            return ResponseEntity.ok(updated);
        } catch (IOException e) {
            return ResponseEntity
                    .status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(new ErrorResponse(500, "File upload failed: " + e.getMessage()));
        } catch (Exception e) {
            return ResponseEntity
                    .status(HttpStatus.NOT_FOUND)
                    .body(new ErrorResponse(404, e.getMessage()));
        }
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> deleteStudyMaterial(@PathVariable Long id) {
        try {
            studyMaterialService.deleteStudyMaterial(id);
            return ResponseEntity.ok("Study material deleted successfully");
        } catch (Exception e) {
            return ResponseEntity
                    .status(HttpStatus.NOT_FOUND)
                    .body(new ErrorResponse(404, e.getMessage()));
        }
    }

    @PatchMapping("/{id}/toggle-status")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> toggleStudyMaterialStatus(@PathVariable Long id) {
        try {
            StudyMaterialDTO material = studyMaterialService.toggleStudyMaterialStatus(id);
            return ResponseEntity.ok(material);
        } catch (Exception e) {
            return ResponseEntity
                    .status(HttpStatus.NOT_FOUND)
                    .body(new ErrorResponse(404, e.getMessage()));
        }
    }

    @PatchMapping("/{id}/toggle-premium")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> togglePremiumStatus(@PathVariable Long id) {
        try {
            StudyMaterialDTO material = studyMaterialService.togglePremiumStatus(id);
            return ResponseEntity.ok(material);
        } catch (Exception e) {
            return ResponseEntity
                    .status(HttpStatus.NOT_FOUND)
                    .body(new ErrorResponse(404, e.getMessage()));
        }
    }

    @GetMapping("/{id}/download")
    public ResponseEntity<?> downloadFile(@PathVariable Long id) {
        try {
            StudyMaterialDTO material = studyMaterialService.getStudyMaterialById(id);
            if (material.getContentUrl() == null) {
                return ResponseEntity.notFound().build();
            }

            Path filePath = Paths.get(UPLOAD_DIR).resolve(material.getContentUrl());
            Resource resource = new UrlResource(filePath.toUri());

            if (!resource.exists()) {
                return ResponseEntity.notFound().build();
            }

            return ResponseEntity.ok()
                    .contentType(MediaType.APPLICATION_PDF)
                    .header(HttpHeaders.CONTENT_DISPOSITION,
                            "inline; filename=\"" + URLEncoder.encode(material.getTitle() + ".pdf", StandardCharsets.UTF_8.toString()) + "\"")
                    .body(resource);
        } catch (Exception e) {
            return ResponseEntity.internalServerError().build();
        }
    }
}