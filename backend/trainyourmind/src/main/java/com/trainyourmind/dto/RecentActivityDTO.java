// backend/src/main/java/com/trainyourmind/dto/RecentActivityDTO.java

package com.trainyourmind.dto;

import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;
import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class RecentActivityDTO {
    private Long id;
    private String activityType; // STUDY_MATERIAL, VIDEO, MOCK_TEST, QUESTION_PRACTICE
    private String activityTypeDisplay;
    private Long contentId;
    private String contentTitle;
    private String contentDescription;
    private String categoryName;

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getActivityType() {
        return activityType;
    }

    public void setActivityType(String activityType) {
        this.activityType = activityType;
    }

    public String getActivityTypeDisplay() {
        return activityTypeDisplay;
    }

    public void setActivityTypeDisplay(String activityTypeDisplay) {
        this.activityTypeDisplay = activityTypeDisplay;
    }

    public Long getContentId() {
        return contentId;
    }

    public void setContentId(Long contentId) {
        this.contentId = contentId;
    }

    public String getContentTitle() {
        return contentTitle;
    }

    public void setContentTitle(String contentTitle) {
        this.contentTitle = contentTitle;
    }

    public String getContentDescription() {
        return contentDescription;
    }

    public void setContentDescription(String contentDescription) {
        this.contentDescription = contentDescription;
    }

    public String getCategoryName() {
        return categoryName;
    }

    public void setCategoryName(String categoryName) {
        this.categoryName = categoryName;
    }

    public LocalDateTime getTimestamp() {
        return timestamp;
    }

    public void setTimestamp(LocalDateTime timestamp) {
        this.timestamp = timestamp;
    }

    public Integer getProgressPercentage() {
        return progressPercentage;
    }

    public void setProgressPercentage(Integer progressPercentage) {
        this.progressPercentage = progressPercentage;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public String getThumbnailUrl() {
        return thumbnailUrl;
    }

    public void setThumbnailUrl(String thumbnailUrl) {
        this.thumbnailUrl = thumbnailUrl;
    }

    public Integer getDurationMinutes() {
        return durationMinutes;
    }

    public void setDurationMinutes(Integer durationMinutes) {
        this.durationMinutes = durationMinutes;
    }

    public String getDifficultyLevel() {
        return difficultyLevel;
    }

    public void setDifficultyLevel(String difficultyLevel) {
        this.difficultyLevel = difficultyLevel;
    }

    private LocalDateTime timestamp;
    private Integer progressPercentage;
    private String status; // COMPLETED, IN_PROGRESS, NOT_STARTED
    private String thumbnailUrl;
    private Integer durationMinutes;
    private String difficultyLevel;

    // Helper method to set display name based on activity type
    public void setActivityTypeDisplay() {
        if (activityType != null) {
            switch (activityType) {
                case "STUDY_MATERIAL":
                    this.activityTypeDisplay = "Study Material";
                    break;
                case "VIDEO":
                    this.activityTypeDisplay = "Video Lecture";
                    break;
                case "MOCK_TEST":
                    this.activityTypeDisplay = "Mock Test";
                    break;
                case "QUESTION_PRACTICE":
                    this.activityTypeDisplay = "Practice Questions";
                    break;
                default:
                    this.activityTypeDisplay = activityType;
            }
        }
    }
}