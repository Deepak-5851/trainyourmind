// backend/src/main/java/com/trainyourmind/dto/CategoryDTO.java

package com.trainyourmind.dto;

import java.time.LocalDateTime;
import java.util.List;

public class CategoryDTO {
    private Long id;
    private String name;
    private String description;
    private Long parentId;
    private String parentName;
    private Integer displayOrder;
    private Boolean isActive;
    private LocalDateTime createdAt;

    // Statistics
    private Integer subcategoryCount;
    private Long studyMaterialCount;
    private Long videoCount;
    private Long questionCount;
    private Long mockTestCount;
    private Long totalContentCount;

    // Nested categories
    private List<CategoryDTO> subcategories;

    // Progress for current user (if applicable)
    private Double userProgressPercentage;
    private Integer completedContentCount;
    private Integer inProgressContentCount;
    private Integer notStartedContentCount;
    private Integer totalContentCountForUser;

    // UI/Display fields
    private String iconUrl;
    private String thumbnailUrl;
    private String colorCode;

    // Path hierarchy
    private String fullPath;
    private Integer level;

    // Default constructor
    public CategoryDTO() {
    }

    // Constructor with fields
    public CategoryDTO(Long id, String name, String description, Long parentId, String parentName,
                       Integer displayOrder, Boolean isActive, LocalDateTime createdAt,
                       Integer subcategoryCount, Long studyMaterialCount, Long videoCount,
                       Long questionCount, Long mockTestCount, Long totalContentCount,
                       List<CategoryDTO> subcategories, Double userProgressPercentage,
                       Integer completedContentCount, Integer inProgressContentCount,
                       Integer notStartedContentCount, Integer totalContentCountForUser,
                       String iconUrl, String thumbnailUrl, String colorCode,
                       String fullPath, Integer level) {
        this.id = id;
        this.name = name;
        this.description = description;
        this.parentId = parentId;
        this.parentName = parentName;
        this.displayOrder = displayOrder;
        this.isActive = isActive;
        this.createdAt = createdAt;
        this.subcategoryCount = subcategoryCount;
        this.studyMaterialCount = studyMaterialCount;
        this.videoCount = videoCount;
        this.questionCount = questionCount;
        this.mockTestCount = mockTestCount;
        this.totalContentCount = totalContentCount;
        this.subcategories = subcategories;
        this.userProgressPercentage = userProgressPercentage;
        this.completedContentCount = completedContentCount;
        this.inProgressContentCount = inProgressContentCount;
        this.notStartedContentCount = notStartedContentCount;
        this.totalContentCountForUser = totalContentCountForUser;
        this.iconUrl = iconUrl;
        this.thumbnailUrl = thumbnailUrl;
        this.colorCode = colorCode;
        this.fullPath = fullPath;
        this.level = level;
    }

    // Getters and Setters
    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public Long getParentId() {
        return parentId;
    }

    public void setParentId(Long parentId) {
        this.parentId = parentId;
    }

    public String getParentName() {
        return parentName;
    }

    public void setParentName(String parentName) {
        this.parentName = parentName;
    }

    public Integer getDisplayOrder() {
        return displayOrder;
    }

    public void setDisplayOrder(Integer displayOrder) {
        this.displayOrder = displayOrder;
    }

    public Boolean getIsActive() {
        return isActive;
    }

    public void setIsActive(Boolean isActive) {
        this.isActive = isActive;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }

    public Integer getSubcategoryCount() {
        return subcategoryCount;
    }

    public void setSubcategoryCount(Integer subcategoryCount) {
        this.subcategoryCount = subcategoryCount;
    }

    public Long getStudyMaterialCount() {
        return studyMaterialCount;
    }

    public void setStudyMaterialCount(Long studyMaterialCount) {
        this.studyMaterialCount = studyMaterialCount;
    }

    public Long getVideoCount() {
        return videoCount;
    }

    public void setVideoCount(Long videoCount) {
        this.videoCount = videoCount;
    }

    public Long getQuestionCount() {
        return questionCount;
    }

    public void setQuestionCount(Long questionCount) {
        this.questionCount = questionCount;
    }

    public Long getMockTestCount() {
        return mockTestCount;
    }

    public void setMockTestCount(Long mockTestCount) {
        this.mockTestCount = mockTestCount;
    }

    public Long getTotalContentCount() {
        return totalContentCount;
    }

    public void setTotalContentCount(Long totalContentCount) {
        this.totalContentCount = totalContentCount;
    }

    public List<CategoryDTO> getSubcategories() {
        return subcategories;
    }

    public void setSubcategories(List<CategoryDTO> subcategories) {
        this.subcategories = subcategories;
    }

    public Double getUserProgressPercentage() {
        return userProgressPercentage;
    }

    public void setUserProgressPercentage(Double userProgressPercentage) {
        this.userProgressPercentage = userProgressPercentage;
    }

    public Integer getCompletedContentCount() {
        return completedContentCount;
    }

    public void setCompletedContentCount(Integer completedContentCount) {
        this.completedContentCount = completedContentCount;
    }

    public Integer getInProgressContentCount() {
        return inProgressContentCount;
    }

    public void setInProgressContentCount(Integer inProgressContentCount) {
        this.inProgressContentCount = inProgressContentCount;
    }

    public Integer getNotStartedContentCount() {
        return notStartedContentCount;
    }

    public void setNotStartedContentCount(Integer notStartedContentCount) {
        this.notStartedContentCount = notStartedContentCount;
    }

    public Integer getTotalContentCountForUser() {
        return totalContentCountForUser;
    }

    public void setTotalContentCountForUser(Integer totalContentCountForUser) {
        this.totalContentCountForUser = totalContentCountForUser;
    }

    public String getIconUrl() {
        return iconUrl;
    }

    public void setIconUrl(String iconUrl) {
        this.iconUrl = iconUrl;
    }

    public String getThumbnailUrl() {
        return thumbnailUrl;
    }

    public void setThumbnailUrl(String thumbnailUrl) {
        this.thumbnailUrl = thumbnailUrl;
    }

    public String getColorCode() {
        return colorCode;
    }

    public void setColorCode(String colorCode) {
        this.colorCode = colorCode;
    }

    public String getFullPath() {
        return fullPath;
    }

    public void setFullPath(String fullPath) {
        this.fullPath = fullPath;
    }

    public Integer getLevel() {
        return level;
    }

    public void setLevel(Integer level) {
        this.level = level;
    }

    // Helper method to calculate total content
    public void calculateTotalContent() {
        this.totalContentCount = (studyMaterialCount != null ? studyMaterialCount : 0) +
                (videoCount != null ? videoCount : 0) +
                (questionCount != null ? questionCount : 0) +
                (mockTestCount != null ? mockTestCount : 0);
    }

    // Helper method to calculate user progress percentage
    public void calculateUserProgressPercentage() {
        if (totalContentCountForUser != null && totalContentCountForUser > 0) {
            this.userProgressPercentage = (completedContentCount != null ?
                    (completedContentCount * 100.0 / totalContentCountForUser) : 0);
        }
    }
}