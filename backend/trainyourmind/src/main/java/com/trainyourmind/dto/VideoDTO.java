// backend/src/main/java/com/trainyourmind/dto/VideoDTO.java
package com.trainyourmind.dto;

import com.trainyourmind.model.Video;
import java.time.LocalDateTime;

public class VideoDTO {
    private Long id;
    private String title;
    private String description;
    private String videoUrl;
    private String embedUrl;
    private String thumbnailUrl;
    private String videoProvider;
    private String videoId;
    private Long categoryId;
    private String categoryName;
    private Integer durationMinutes;
    private Integer durationSeconds;  // Added for compatibility
    private Long viewsCount;
    private Boolean isPremium;
    private Boolean isActive;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;

    // Constructors
    public VideoDTO() {}

    public VideoDTO(Long id, String title, String description, String videoUrl, String embedUrl,
                    String thumbnailUrl, String videoProvider, String videoId, Long categoryId,
                    String categoryName, Integer durationMinutes, Integer durationSeconds,
                    Long viewsCount, Boolean isPremium, Boolean isActive,
                    LocalDateTime createdAt, LocalDateTime updatedAt) {
        this.id = id;
        this.title = title;
        this.description = description;
        this.videoUrl = videoUrl;
        this.embedUrl = embedUrl;
        this.thumbnailUrl = thumbnailUrl;
        this.videoProvider = videoProvider;
        this.videoId = videoId;
        this.categoryId = categoryId;
        this.categoryName = categoryName;
        this.durationMinutes = durationMinutes;
        this.durationSeconds = durationSeconds;
        this.viewsCount = viewsCount;
        this.isPremium = isPremium;
        this.isActive = isActive;
        this.createdAt = createdAt;
        this.updatedAt = updatedAt;
    }

    // Static factory method - FROM ENTITY
    public static VideoDTO fromEntity(Video video) {
        if (video == null) return null;

        VideoDTO dto = new VideoDTO();
        dto.setId(video.getId());
        dto.setTitle(video.getTitle());
        dto.setDescription(video.getDescription());
        dto.setVideoUrl(video.getVideoUrl());
        dto.setEmbedUrl(video.getEmbedUrl());
        dto.setThumbnailUrl(video.getThumbnailUrl() != null ? video.getThumbnailUrl() : video.getProviderThumbnailUrl());
        dto.setVideoProvider(video.getVideoProvider());
        dto.setVideoId(video.getVideoId());

        if (video.getCategory() != null) {
            dto.setCategoryId(video.getCategory().getId());
            dto.setCategoryName(video.getCategory().getName());
        }

        dto.setDurationMinutes(video.getDurationMinutes());
        dto.setDurationSeconds(video.getDurationSeconds());
        dto.setViewsCount(video.getViewsCount());
        dto.setIsPremium(video.getIsPremium());
        dto.setIsActive(video.getIsActive());
        dto.setCreatedAt(video.getCreatedAt());
        dto.setUpdatedAt(video.getUpdatedAt());

        return dto;
    }

    // Static factory method with user progress (for user-specific data)
    public static VideoDTO fromEntityWithProgress(Video video, Integer watchProgress, Boolean isBookmarked, LocalDateTime lastWatchedAt) {
        VideoDTO dto = fromEntity(video);
        if (dto != null) {
            // Add user-specific fields if needed
            // dto.setWatchProgress(watchProgress);
            // dto.setIsBookmarked(isBookmarked);
            // dto.setLastWatchedAt(lastWatchedAt);
        }
        return dto;
    }

    // Getters
    public Long getId() { return id; }
    public String getTitle() { return title; }
    public String getDescription() { return description; }
    public String getVideoUrl() { return videoUrl; }
    public String getEmbedUrl() { return embedUrl; }
    public String getThumbnailUrl() { return thumbnailUrl; }
    public String getVideoProvider() { return videoProvider; }
    public String getVideoId() { return videoId; }
    public Long getCategoryId() { return categoryId; }
    public String getCategoryName() { return categoryName; }
    public Integer getDurationMinutes() { return durationMinutes; }
    public Integer getDurationSeconds() { return durationSeconds; }
    public Long getViewsCount() { return viewsCount; }
    public Boolean getIsPremium() { return isPremium; }
    public Boolean getIsActive() { return isActive; }
    public LocalDateTime getCreatedAt() { return createdAt; }
    public LocalDateTime getUpdatedAt() { return updatedAt; }

    // Setters
    public void setId(Long id) { this.id = id; }
    public void setTitle(String title) { this.title = title; }
    public void setDescription(String description) { this.description = description; }
    public void setVideoUrl(String videoUrl) { this.videoUrl = videoUrl; }
    public void setEmbedUrl(String embedUrl) { this.embedUrl = embedUrl; }
    public void setThumbnailUrl(String thumbnailUrl) { this.thumbnailUrl = thumbnailUrl; }
    public void setVideoProvider(String videoProvider) { this.videoProvider = videoProvider; }
    public void setVideoId(String videoId) { this.videoId = videoId; }
    public void setCategoryId(Long categoryId) { this.categoryId = categoryId; }
    public void setCategoryName(String categoryName) { this.categoryName = categoryName; }
    public void setDurationMinutes(Integer durationMinutes) { this.durationMinutes = durationMinutes; }
    public void setDurationSeconds(Integer durationSeconds) { this.durationSeconds = durationSeconds; }
    public void setViewsCount(Long viewsCount) { this.viewsCount = viewsCount; }
    public void setIsPremium(Boolean isPremium) { this.isPremium = isPremium; }
    public void setIsActive(Boolean isActive) { this.isActive = isActive; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
    public void setUpdatedAt(LocalDateTime updatedAt) { this.updatedAt = updatedAt; }

    // Helper method to get formatted duration
    public String getFormattedDuration() {
        if (durationMinutes != null) {
            int hours = durationMinutes / 60;
            int mins = durationMinutes % 60;
            if (hours > 0) {
                return String.format("%d hr %d min", hours, mins);
            }
            return String.format("%d min", mins);
        }
        if (durationSeconds != null) {
            int minutes = durationSeconds / 60;
            return String.format("%d min", minutes);
        }
        return "N/A";
    }
}