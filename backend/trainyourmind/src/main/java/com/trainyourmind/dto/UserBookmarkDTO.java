// backend/src/main/java/com/trainyourmind/dto/UserBookmarkDTO.java

package com.trainyourmind.dto;

import com.trainyourmind.model.UserBookmark;
import com.fasterxml.jackson.annotation.JsonInclude;
import java.time.LocalDateTime;

@JsonInclude(JsonInclude.Include.NON_NULL)
public class UserBookmarkDTO {

    private Long id;
    private Long userId;
    private String bookmarkType;
    private Long itemId;
    private String itemTitle;
    private String itemDescription;
    private String thumbnailUrl;
    private String notes;
    private String tags;
    private LocalDateTime createdAt;

    // Additional fields based on type
    private String categoryName;
    private String difficultyLevel;
    private Integer duration;

    public UserBookmarkDTO() {
    }

    public UserBookmarkDTO(Long id, Long userId, String bookmarkType, Long itemId, String itemTitle,
                           String itemDescription, String thumbnailUrl, String notes, String tags,
                           LocalDateTime createdAt, String categoryName, String difficultyLevel, Integer duration) {
        this.id = id;
        this.userId = userId;
        this.bookmarkType = bookmarkType;
        this.itemId = itemId;
        this.itemTitle = itemTitle;
        this.itemDescription = itemDescription;
        this.thumbnailUrl = thumbnailUrl;
        this.notes = notes;
        this.tags = tags;
        this.createdAt = createdAt;
        this.categoryName = categoryName;
        this.difficultyLevel = difficultyLevel;
        this.duration = duration;
    }

    // Static factory method to create from entity
    public static UserBookmarkDTO fromEntity(UserBookmark bookmark) {
        if (bookmark == null) return null;

        UserBookmarkDTO dto = new UserBookmarkDTO();
        dto.setId(bookmark.getId());
        dto.setUserId(bookmark.getUser() != null ? bookmark.getUser().getId() : null);
        dto.setBookmarkType(bookmark.getBookmarkType());
        dto.setItemId(bookmark.getItemId());
        dto.setItemTitle(bookmark.getItemTitle());
        dto.setNotes(bookmark.getNotes());
        dto.setTags(bookmark.getTags());
        dto.setCreatedAt(bookmark.getCreatedAt());

        // Set type-specific fields
        if (bookmark.getStudyMaterial() != null) {
            dto.setItemDescription(bookmark.getStudyMaterial().getDescription());
            dto.setCategoryName(bookmark.getStudyMaterial().getCategory() != null ?
                    bookmark.getStudyMaterial().getCategory().getName() : null);
            dto.setDifficultyLevel(bookmark.getStudyMaterial().getDifficultyLevel() != null ?
                    bookmark.getStudyMaterial().getDifficultyLevel().name() : null);
            dto.setDuration(bookmark.getStudyMaterial().getDurationMinutes());
        } else if (bookmark.getVideo() != null) {
            dto.setItemDescription(bookmark.getVideo().getDescription());
            dto.setThumbnailUrl(bookmark.getVideo().getThumbnailUrl());
            dto.setCategoryName(bookmark.getVideo().getCategory() != null ?
                    bookmark.getVideo().getCategory().getName() : null);
            dto.setDuration(bookmark.getVideo().getDurationSeconds());
        } else if (bookmark.getQuestion() != null) {
            dto.setItemDescription(bookmark.getQuestion().getExplanation());
            dto.setCategoryName(bookmark.getQuestion().getCategory() != null ?
                    bookmark.getQuestion().getCategory().getName() : null);
            dto.setDifficultyLevel(bookmark.getQuestion().getDifficultyLevel() != null ?
                    bookmark.getQuestion().getDifficultyLevel().name() : null);
        }

        return dto;
    }

    // Getters and Setters
    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public Long getUserId() {
        return userId;
    }

    public void setUserId(Long userId) {
        this.userId = userId;
    }

    public String getBookmarkType() {
        return bookmarkType;
    }

    public void setBookmarkType(String bookmarkType) {
        this.bookmarkType = bookmarkType;
    }

    public Long getItemId() {
        return itemId;
    }

    public void setItemId(Long itemId) {
        this.itemId = itemId;
    }

    public String getItemTitle() {
        return itemTitle;
    }

    public void setItemTitle(String itemTitle) {
        this.itemTitle = itemTitle;
    }

    public String getItemDescription() {
        return itemDescription;
    }

    public void setItemDescription(String itemDescription) {
        this.itemDescription = itemDescription;
    }

    public String getThumbnailUrl() {
        return thumbnailUrl;
    }

    public void setThumbnailUrl(String thumbnailUrl) {
        this.thumbnailUrl = thumbnailUrl;
    }

    public String getNotes() {
        return notes;
    }

    public void setNotes(String notes) {
        this.notes = notes;
    }

    public String getTags() {
        return tags;
    }

    public void setTags(String tags) {
        this.tags = tags;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }

    public String getCategoryName() {
        return categoryName;
    }

    public void setCategoryName(String categoryName) {
        this.categoryName = categoryName;
    }

    public String getDifficultyLevel() {
        return difficultyLevel;
    }

    public void setDifficultyLevel(String difficultyLevel) {
        this.difficultyLevel = difficultyLevel;
    }

    public Integer getDuration() {
        return duration;
    }

    public void setDuration(Integer duration) {
        this.duration = duration;
    }
}