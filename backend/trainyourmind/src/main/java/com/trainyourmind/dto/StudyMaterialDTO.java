// backend/src/main/java/com/trainyourmind/dto/StudyMaterialDTO.java

package com.trainyourmind.dto;

import com.trainyourmind.model.StudyMaterial;
import com.trainyourmind.model.ContentType;
import com.trainyourmind.model.DifficultyLevel;
import com.fasterxml.jackson.annotation.JsonInclude;
import java.time.LocalDateTime;
import java.util.List;

@JsonInclude(JsonInclude.Include.NON_NULL)
public class StudyMaterialDTO {
    private Long id;
    private String title;
    private String description;
    private Long categoryId;
    private String categoryName;
    private ContentType contentType;
    private String contentTypeDisplay;
    private String contentUrl;
    private String contentText;
    private Integer durationMinutes;
    private DifficultyLevel difficultyLevel;
    private String difficultyLevelDisplay;
    private Long viewsCount;
    private Boolean isPremium;
    private Boolean isActive;
    private Boolean isBookmarked;
    private Integer userProgress;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;

    // Additional fields for display
    private String thumbnailUrl;
    private String authorName;
    private Double averageRating;
    private Integer totalRatings;
    private List<String> tags;
    private String fileSize;
    private Integer pageCount;

    // Constructors
    public StudyMaterialDTO() {}

    public StudyMaterialDTO(Long id, String title, String description, Long categoryId, String categoryName,
                            ContentType contentType, String contentTypeDisplay, String contentUrl,
                            String contentText, Integer durationMinutes, DifficultyLevel difficultyLevel,
                            String difficultyLevelDisplay, Long viewsCount, Boolean isPremium, Boolean isActive,
                            Boolean isBookmarked, Integer userProgress, LocalDateTime createdAt,
                            LocalDateTime updatedAt, String thumbnailUrl, String authorName,
                            Double averageRating, Integer totalRatings, List<String> tags,
                            String fileSize, Integer pageCount) {
        this.id = id;
        this.title = title;
        this.description = description;
        this.categoryId = categoryId;
        this.categoryName = categoryName;
        this.contentType = contentType;
        this.contentTypeDisplay = contentTypeDisplay;
        this.contentUrl = contentUrl;
        this.contentText = contentText;
        this.durationMinutes = durationMinutes;
        this.difficultyLevel = difficultyLevel;
        this.difficultyLevelDisplay = difficultyLevelDisplay;
        this.viewsCount = viewsCount;
        this.isPremium = isPremium;
        this.isActive = isActive;
        this.isBookmarked = isBookmarked;
        this.userProgress = userProgress;
        this.createdAt = createdAt;
        this.updatedAt = updatedAt;
        this.thumbnailUrl = thumbnailUrl;
        this.authorName = authorName;
        this.averageRating = averageRating;
        this.totalRatings = totalRatings;
        this.tags = tags;
        this.fileSize = fileSize;
        this.pageCount = pageCount;
    }

    // Getters
    public Long getId() { return id; }
    public String getTitle() { return title; }
    public String getDescription() { return description; }
    public Long getCategoryId() { return categoryId; }
    public String getCategoryName() { return categoryName; }
    public ContentType getContentType() { return contentType; }
    public String getContentTypeDisplay() { return contentTypeDisplay; }
    public String getContentUrl() { return contentUrl; }
    public String getContentText() { return contentText; }
    public Integer getDurationMinutes() { return durationMinutes; }
    public DifficultyLevel getDifficultyLevel() { return difficultyLevel; }
    public String getDifficultyLevelDisplay() { return difficultyLevelDisplay; }
    public Long getViewsCount() { return viewsCount; }
    public Boolean getIsPremium() { return isPremium; }
    public Boolean getIsActive() { return isActive; }
    public Boolean getIsBookmarked() { return isBookmarked; }
    public Integer getUserProgress() { return userProgress; }
    public LocalDateTime getCreatedAt() { return createdAt; }
    public LocalDateTime getUpdatedAt() { return updatedAt; }
    public String getThumbnailUrl() { return thumbnailUrl; }
    public String getAuthorName() { return authorName; }
    public Double getAverageRating() { return averageRating; }
    public Integer getTotalRatings() { return totalRatings; }
    public List<String> getTags() { return tags; }
    public String getFileSize() { return fileSize; }
    public Integer getPageCount() { return pageCount; }

    // Setters
    public void setId(Long id) { this.id = id; }
    public void setTitle(String title) { this.title = title; }
    public void setDescription(String description) { this.description = description; }
    public void setCategoryId(Long categoryId) { this.categoryId = categoryId; }
    public void setCategoryName(String categoryName) { this.categoryName = categoryName; }
    public void setContentType(ContentType contentType) { this.contentType = contentType; }
    public void setContentTypeDisplay(String contentTypeDisplay) { this.contentTypeDisplay = contentTypeDisplay; }
    public void setContentUrl(String contentUrl) { this.contentUrl = contentUrl; }
    public void setContentText(String contentText) { this.contentText = contentText; }
    public void setDurationMinutes(Integer durationMinutes) { this.durationMinutes = durationMinutes; }
    public void setDifficultyLevel(DifficultyLevel difficultyLevel) { this.difficultyLevel = difficultyLevel; }
    public void setDifficultyLevelDisplay(String difficultyLevelDisplay) { this.difficultyLevelDisplay = difficultyLevelDisplay; }
    public void setViewsCount(Long viewsCount) { this.viewsCount = viewsCount; }
    public void setIsPremium(Boolean isPremium) { this.isPremium = isPremium; }
    public void setIsActive(Boolean isActive) { this.isActive = isActive; }
    public void setIsBookmarked(Boolean isBookmarked) { this.isBookmarked = isBookmarked; }
    public void setUserProgress(Integer userProgress) { this.userProgress = userProgress; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
    public void setUpdatedAt(LocalDateTime updatedAt) { this.updatedAt = updatedAt; }
    public void setThumbnailUrl(String thumbnailUrl) { this.thumbnailUrl = thumbnailUrl; }
    public void setAuthorName(String authorName) { this.authorName = authorName; }
    public void setAverageRating(Double averageRating) { this.averageRating = averageRating; }
    public void setTotalRatings(Integer totalRatings) { this.totalRatings = totalRatings; }
    public void setTags(List<String> tags) { this.tags = tags; }
    public void setFileSize(String fileSize) { this.fileSize = fileSize; }
    public void setPageCount(Integer pageCount) { this.pageCount = pageCount; }

    // Helper methods
    public void setDisplayNames() {
        // Set content type display
        if (contentType != null) {
            switch (contentType) {
                case PDF:
                    this.contentTypeDisplay = "PDF Document";
                    break;
                case TEXT:
                    this.contentTypeDisplay = "Text Article";
                    break;
                case VIDEO:
                    this.contentTypeDisplay = "Video Lecture";
                    break;
                default:
                    this.contentTypeDisplay = contentType.name();
            }
        }

        // Set difficulty level display
        if (difficultyLevel != null) {
            switch (difficultyLevel) {
                case BEGINNER:
                    this.difficultyLevelDisplay = "Beginner";
                    break;
                case INTERMEDIATE:
                    this.difficultyLevelDisplay = "Intermediate";
                    break;
                case ADVANCED:
                    this.difficultyLevelDisplay = "Advanced";
                    break;
                default:
                    this.difficultyLevelDisplay = difficultyLevel.name();
            }
        }
    }

    // Static factory method to create from entity
    public static StudyMaterialDTO fromEntity(StudyMaterial material) {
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

        dto.setDisplayNames();

        return dto;
    }

    // Static factory method with user progress
    public static StudyMaterialDTO fromEntityWithProgress(StudyMaterial material, Integer userProgress, Boolean isBookmarked) {
        StudyMaterialDTO dto = fromEntity(material);
        if (dto != null) {
            dto.setUserProgress(userProgress != null ? userProgress : 0);
            dto.setIsBookmarked(isBookmarked != null ? isBookmarked : false);
        }
        return dto;
    }
}