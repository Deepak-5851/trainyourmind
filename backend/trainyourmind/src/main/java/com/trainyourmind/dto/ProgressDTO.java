// backend/src/main/java/com/trainyourmind/dto/ProgressDTO.java

package com.trainyourmind.dto;

import com.trainyourmind.model.UserProgress;
import com.fasterxml.jackson.annotation.JsonInclude;
import java.time.LocalDateTime;

@JsonInclude(JsonInclude.Include.NON_NULL)
public class ProgressDTO {
    private Long id;
    private Long userId;
    private String username;
    private Long materialId;
    private String materialTitle;
    private Long videoId;
    private String videoTitle;
    private String contentType;
    private Integer progressPercentage;
    private LocalDateTime lastAccessed;
    private Boolean isCompleted;
    private LocalDateTime completedAt;
    private Integer timeSpentMinutes;
    private String categoryName;
    private String thumbnailUrl;
    private Integer totalDuration;
    private Integer remainingTime;
    private String status;

    // Constructors
    public ProgressDTO() {}

    public ProgressDTO(Long id, Long userId, String username, Long materialId, String materialTitle,
                       Long videoId, String videoTitle, String contentType, Integer progressPercentage,
                       LocalDateTime lastAccessed, Boolean isCompleted, LocalDateTime completedAt,
                       Integer timeSpentMinutes, String categoryName, String thumbnailUrl,
                       Integer totalDuration, Integer remainingTime, String status) {
        this.id = id;
        this.userId = userId;
        this.username = username;
        this.materialId = materialId;
        this.materialTitle = materialTitle;
        this.videoId = videoId;
        this.videoTitle = videoTitle;
        this.contentType = contentType;
        this.progressPercentage = progressPercentage;
        this.lastAccessed = lastAccessed;
        this.isCompleted = isCompleted;
        this.completedAt = completedAt;
        this.timeSpentMinutes = timeSpentMinutes;
        this.categoryName = categoryName;
        this.thumbnailUrl = thumbnailUrl;
        this.totalDuration = totalDuration;
        this.remainingTime = remainingTime;
        this.status = status;
    }

    // Getters
    public Long getId() { return id; }
    public Long getUserId() { return userId; }
    public String getUsername() { return username; }
    public Long getMaterialId() { return materialId; }
    public String getMaterialTitle() { return materialTitle; }
    public Long getVideoId() { return videoId; }
    public String getVideoTitle() { return videoTitle; }
    public String getContentType() { return contentType; }
    public Integer getProgressPercentage() { return progressPercentage; }
    public LocalDateTime getLastAccessed() { return lastAccessed; }
    public Boolean getIsCompleted() { return isCompleted; }
    public LocalDateTime getCompletedAt() { return completedAt; }
    public Integer getTimeSpentMinutes() { return timeSpentMinutes; }
    public String getCategoryName() { return categoryName; }
    public String getThumbnailUrl() { return thumbnailUrl; }
    public Integer getTotalDuration() { return totalDuration; }
    public Integer getRemainingTime() { return remainingTime; }
    public String getStatus() { return status; }

    // Setters
    public void setId(Long id) { this.id = id; }
    public void setUserId(Long userId) { this.userId = userId; }
    public void setUsername(String username) { this.username = username; }
    public void setMaterialId(Long materialId) { this.materialId = materialId; }
    public void setMaterialTitle(String materialTitle) { this.materialTitle = materialTitle; }
    public void setVideoId(Long videoId) { this.videoId = videoId; }
    public void setVideoTitle(String videoTitle) { this.videoTitle = videoTitle; }
    public void setContentType(String contentType) { this.contentType = contentType; }
    public void setProgressPercentage(Integer progressPercentage) { this.progressPercentage = progressPercentage; }
    public void setLastAccessed(LocalDateTime lastAccessed) { this.lastAccessed = lastAccessed; }
    public void setIsCompleted(Boolean isCompleted) { this.isCompleted = isCompleted; }
    public void setCompletedAt(LocalDateTime completedAt) { this.completedAt = completedAt; }
    public void setTimeSpentMinutes(Integer timeSpentMinutes) { this.timeSpentMinutes = timeSpentMinutes; }
    public void setCategoryName(String categoryName) { this.categoryName = categoryName; }
    public void setThumbnailUrl(String thumbnailUrl) { this.thumbnailUrl = thumbnailUrl; }
    public void setTotalDuration(Integer totalDuration) { this.totalDuration = totalDuration; }
    public void setRemainingTime(Integer remainingTime) { this.remainingTime = remainingTime; }
    public void setStatus(String status) { this.status = status; }

    // Helper methods - ADD THESE METHODS
    public void calculateStatus() {
        if (Boolean.TRUE.equals(isCompleted)) {
            this.status = "COMPLETED";
        } else if (progressPercentage != null && progressPercentage > 0) {
            this.status = "IN_PROGRESS";
        } else {
            this.status = "NOT_STARTED";
        }
    }

    public void calculateRemainingTime() {
        if (totalDuration != null && progressPercentage != null) {
            this.remainingTime = totalDuration - (totalDuration * progressPercentage / 100);
        }
    }

    // Static factory method
    public static ProgressDTO fromEntity(UserProgress progress) {
        if (progress == null) return null;

        ProgressDTO dto = new ProgressDTO();
        dto.setId(progress.getId());

        if (progress.getUser() != null) {
            dto.setUserId(progress.getUser().getId());
            dto.setUsername(progress.getUser().getUsername());
        }

        dto.setProgressPercentage(progress.getProgressPercentage());
        dto.setLastAccessed(progress.getLastAccessed());
        dto.setIsCompleted(progress.getIsCompleted());
        dto.setCompletedAt(progress.getCompletedAt());
        dto.setTimeSpentMinutes(progress.getTimeSpentMinutes());

        if (progress.getStudyMaterial() != null) {
            dto.setMaterialId(progress.getStudyMaterial().getId());
            dto.setMaterialTitle(progress.getStudyMaterial().getTitle());
            dto.setContentType("STUDY_MATERIAL");
            if (progress.getStudyMaterial().getCategory() != null) {
                dto.setCategoryName(progress.getStudyMaterial().getCategory().getName());
            }
            dto.setTotalDuration(progress.getStudyMaterial().getDurationMinutes());
        }

        if (progress.getVideo() != null) {
            dto.setVideoId(progress.getVideo().getId());
            dto.setVideoTitle(progress.getVideo().getTitle());
            dto.setContentType("VIDEO");
            if (progress.getVideo().getCategory() != null) {
                dto.setCategoryName(progress.getVideo().getCategory().getName());
            }
            dto.setThumbnailUrl(progress.getVideo().getThumbnailUrl());
            dto.setTotalDuration(progress.getVideo().getDurationMinutes());
        }

        dto.calculateStatus();
        dto.calculateRemainingTime();

        return dto;
    }
}