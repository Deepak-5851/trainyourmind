// backend/src/main/java/com/trainyourmind/service/StudyMaterialService.java

package com.trainyourmind.service;

import com.trainyourmind.dto.StudyMaterialDTO;
import com.trainyourmind.exception.CategoryNotFoundException;
import com.trainyourmind.exception.StudyMaterialNotFoundException;
import com.trainyourmind.model.Category;
import com.trainyourmind.model.StudyMaterial;
import com.trainyourmind.repository.CategoryRepository;
import com.trainyourmind.repository.StudyMaterialRepository;
import com.trainyourmind.repository.UserProgressRepository;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.time.LocalDateTime;
import java.util.UUID;

@Service
public class StudyMaterialService {

    private final StudyMaterialRepository studyMaterialRepository;
    private final CategoryRepository categoryRepository;
    private final UserProgressRepository progressRepository;

    private final String UPLOAD_DIR = "uploads/study-materials/";

    // Constructor
    public StudyMaterialService(StudyMaterialRepository studyMaterialRepository,
                                CategoryRepository categoryRepository,
                                UserProgressRepository progressRepository) {
        this.studyMaterialRepository = studyMaterialRepository;
        this.categoryRepository = categoryRepository;
        this.progressRepository = progressRepository;
    }

    @Transactional
    public StudyMaterialDTO createStudyMaterial(StudyMaterialDTO materialDTO, MultipartFile file) throws IOException {
        System.out.println("Creating study material with title: " + materialDTO.getTitle());

        Category category = categoryRepository.findById(materialDTO.getCategoryId())
                .orElseThrow(() -> new CategoryNotFoundException("Category not found with id: " + materialDTO.getCategoryId()));

        StudyMaterial material = new StudyMaterial();
        material.setTitle(materialDTO.getTitle());
        material.setDescription(materialDTO.getDescription());
        material.setCategory(category);
        material.setContentType(materialDTO.getContentType());
        material.setDifficultyLevel(materialDTO.getDifficultyLevel());
        material.setDurationMinutes(materialDTO.getDurationMinutes());
        material.setIsPremium(materialDTO.getIsPremium());
        material.setIsActive(true);
        material.setViewsCount(0L);

        if (file != null && !file.isEmpty()) {
            String fileName = saveFile(file);
            material.setContentUrl(fileName);
            System.out.println("File saved as: " + fileName);
        } else if (materialDTO.getContentUrl() != null) {
            material.setContentUrl(materialDTO.getContentUrl());
        }

        StudyMaterial savedMaterial = studyMaterialRepository.save(material);
        System.out.println("Study material saved with ID: " + savedMaterial.getId());

        return convertToDTO(savedMaterial);
    }

    public Page<StudyMaterialDTO> getAllStudyMaterials(Pageable pageable) {
        return studyMaterialRepository.findAll(pageable)
                .map(this::convertToDTO);
    }

    public Page<StudyMaterialDTO> getActiveStudyMaterials(Pageable pageable) {
        return studyMaterialRepository.findByIsActiveTrue(pageable)
                .map(this::convertToDTO);
    }

    public Page<StudyMaterialDTO> getStudyMaterialsByCategory(Long categoryId, Pageable pageable) {
        if (!categoryRepository.existsById(categoryId)) {
            throw new CategoryNotFoundException("Category not found with id: " + categoryId);
        }
        return studyMaterialRepository.findByCategoryId(categoryId, pageable)
                .map(this::convertToDTO);
    }

    public Page<StudyMaterialDTO> getFreeStudyMaterialsByCategory(Long categoryId, Pageable pageable) {
        if (!categoryRepository.existsById(categoryId)) {
            throw new CategoryNotFoundException("Category not found with id: " + categoryId);
        }
        return studyMaterialRepository.findByCategoryIdAndIsPremiumFalse(categoryId, pageable)
                .map(this::convertToDTO);
    }

    public Page<StudyMaterialDTO> getPremiumStudyMaterialsByCategory(Long categoryId, Pageable pageable) {
        if (!categoryRepository.existsById(categoryId)) {
            throw new CategoryNotFoundException("Category not found with id: " + categoryId);
        }
        return studyMaterialRepository.findByCategoryIdAndIsPremiumTrue(categoryId, pageable)
                .map(this::convertToDTO);
    }

    public StudyMaterialDTO getStudyMaterialById(Long id) {
        StudyMaterial material = studyMaterialRepository.findById(id)
                .orElseThrow(() -> new StudyMaterialNotFoundException("Study material not found with id: " + id));

        // Increment view count
        Long currentViews = material.getViewsCount();
        material.setViewsCount(currentViews != null ? currentViews + 1 : 1);
        studyMaterialRepository.save(material);

        return convertToDTO(material);
    }

    public Page<StudyMaterialDTO> searchStudyMaterials(String keyword, Pageable pageable) {
        if (keyword == null || keyword.trim().isEmpty()) {
            return Page.empty(pageable);
        }
        return studyMaterialRepository.search(keyword.trim(), pageable)
                .map(this::convertToDTO);
    }

    public Page<StudyMaterialDTO> getPopularStudyMaterials(Pageable pageable) {
        return studyMaterialRepository.findPopularStudyMaterials(pageable)
                .map(this::convertToDTO);
    }

    public Page<StudyMaterialDTO> getRecentStudyMaterials(Pageable pageable) {
        return studyMaterialRepository.findRecentStudyMaterials(pageable)
                .map(this::convertToDTO);
    }

    public Page<StudyMaterialDTO> getStudyMaterialsByDifficulty(String difficulty, Pageable pageable) {
        return studyMaterialRepository.findByDifficultyLevel(difficulty, pageable)
                .map(this::convertToDTO);
    }

    @Transactional
    public StudyMaterialDTO updateStudyMaterial(Long id, StudyMaterialDTO materialDTO, MultipartFile file) throws IOException {
        StudyMaterial material = studyMaterialRepository.findById(id)
                .orElseThrow(() -> new StudyMaterialNotFoundException("Study material not found with id: " + id));

        material.setTitle(materialDTO.getTitle());
        material.setDescription(materialDTO.getDescription());
        material.setDifficultyLevel(materialDTO.getDifficultyLevel());
        material.setDurationMinutes(materialDTO.getDurationMinutes());
        material.setIsPremium(materialDTO.getIsPremium());

        if (materialDTO.getCategoryId() != null &&
                !materialDTO.getCategoryId().equals(material.getCategory().getId())) {
            Category category = categoryRepository.findById(materialDTO.getCategoryId())
                    .orElseThrow(() -> new CategoryNotFoundException("Category not found with id: " + materialDTO.getCategoryId()));
            material.setCategory(category);
        }

        if (file != null && !file.isEmpty()) {
            // Delete old file if exists
            if (material.getContentUrl() != null && !material.getContentUrl().startsWith("http")) {
                deleteFile(material.getContentUrl());
            }
            String fileName = saveFile(file);
            material.setContentUrl(fileName);
        } else if (materialDTO.getContentUrl() != null) {
            material.setContentUrl(materialDTO.getContentUrl());
        }

        StudyMaterial updatedMaterial = studyMaterialRepository.save(material);
        return convertToDTO(updatedMaterial);
    }

    @Transactional
    public void deleteStudyMaterial(Long id) {
        if (!studyMaterialRepository.existsById(id)) {
            throw new StudyMaterialNotFoundException("Study material not found with id: " + id);
        }

        StudyMaterial material = studyMaterialRepository.findById(id).get();

        // Delete associated file if exists
        if (material.getContentUrl() != null && !material.getContentUrl().startsWith("http")) {
            deleteFile(material.getContentUrl());
        }

        studyMaterialRepository.deleteById(id);
    }

    @Transactional
    public StudyMaterialDTO toggleStudyMaterialStatus(Long id) {
        StudyMaterial material = studyMaterialRepository.findById(id)
                .orElseThrow(() -> new StudyMaterialNotFoundException("Study material not found with id: " + id));

        material.setIsActive(!material.getIsActive());
        StudyMaterial updatedMaterial = studyMaterialRepository.save(material);
        return convertToDTO(updatedMaterial);
    }

    @Transactional
    public StudyMaterialDTO togglePremiumStatus(Long id) {
        StudyMaterial material = studyMaterialRepository.findById(id)
                .orElseThrow(() -> new StudyMaterialNotFoundException("Study material not found with id: " + id));

        material.setIsPremium(!material.getIsPremium());
        StudyMaterial updatedMaterial = studyMaterialRepository.save(material);
        return convertToDTO(updatedMaterial);
    }

    public Long getTotalViewsCount() {
        Long count = studyMaterialRepository.getTotalViewsCount();
        return count != null ? count : 0L;
    }

    public Long getStudyMaterialCountByCategory(Long categoryId) {
        return studyMaterialRepository.countByCategoryId(categoryId);
    }

    public Long getTotalStudyMaterialCount() {
        return studyMaterialRepository.count();
    }

    public Long getActiveStudyMaterialCount() {
        return studyMaterialRepository.countByIsActiveTrue();
    }

    public Double getAverageCompletionTime(Long materialId) {
        Double avgTime = progressRepository.getAverageCompletionTimeForMaterial(materialId);
        return avgTime != null ? avgTime : 0.0;
    }

    private String saveFile(MultipartFile file) throws IOException {
        // Create upload directory if it doesn't exist
        Path uploadPath = Paths.get(UPLOAD_DIR);
        if (!Files.exists(uploadPath)) {
            Files.createDirectories(uploadPath);
            System.out.println("Created upload directory: " + uploadPath.toAbsolutePath());
        }

        // Generate unique filename
        String originalFilename = file.getOriginalFilename();
        String fileExtension = "";
        if (originalFilename != null && originalFilename.contains(".")) {
            fileExtension = originalFilename.substring(originalFilename.lastIndexOf("."));
        }

        String fileName = UUID.randomUUID().toString() + fileExtension;
        Path filePath = uploadPath.resolve(fileName);

        // Save file
        Files.copy(file.getInputStream(), filePath);
        System.out.println("File saved to: " + filePath.toAbsolutePath());

        return fileName;
    }

    private void deleteFile(String fileName) {
        try {
            Path filePath = Paths.get(UPLOAD_DIR).resolve(fileName);
            Files.deleteIfExists(filePath);
            System.out.println("Deleted file: " + fileName);
        } catch (IOException e) {
            System.err.println("Failed to delete file: " + fileName);
        }
    }

    // CONVERT TO DTO METHOD
    private StudyMaterialDTO convertToDTO(StudyMaterial material) {
        if (material == null) return null;

        StudyMaterialDTO dto = new StudyMaterialDTO();
        dto.setId(material.getId());
        dto.setTitle(material.getTitle());
        dto.setDescription(material.getDescription());

        if (material.getCategory() != null) {
            dto.setCategoryId(material.getCategory().getId());
            dto.setCategoryName(material.getCategory().getName());
        }

        dto.setContentType(material.getContentType());
        dto.setContentUrl(material.getContentUrl());
        dto.setContentText(material.getContentText());
        dto.setDurationMinutes(material.getDurationMinutes());
        dto.setDifficultyLevel(material.getDifficultyLevel());
        dto.setViewsCount(material.getViewsCount());
        dto.setIsPremium(material.getIsPremium());
        dto.setIsActive(material.getIsActive());
        dto.setCreatedAt(material.getCreatedAt());
        dto.setUpdatedAt(material.getUpdatedAt());

        // Set display names
        if (material.getDifficultyLevel() != null) {
            switch (material.getDifficultyLevel()) {
                case BEGINNER:
                    dto.setDifficultyLevelDisplay("Beginner");
                    break;
                case INTERMEDIATE:
                    dto.setDifficultyLevelDisplay("Intermediate");
                    break;
                case ADVANCED:
                    dto.setDifficultyLevelDisplay("Advanced");
                    break;
            }
        }

        if (material.getContentType() != null) {
            switch (material.getContentType()) {
                case PDF:
                    dto.setContentTypeDisplay("PDF Document");
                    break;
                case TEXT:
                    dto.setContentTypeDisplay("Text Article");
                    break;
                case VIDEO:
                    dto.setContentTypeDisplay("Video Lecture");
                    break;
            }
        }

        return dto;
    }
}