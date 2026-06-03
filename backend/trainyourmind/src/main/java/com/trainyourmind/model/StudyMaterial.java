package com.trainyourmind.model;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "study_materials")
public class StudyMaterial {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 200)
    private String title;

    @Column(columnDefinition = "TEXT")
    private String description;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "category_id", nullable = false)
    private Category category;

    @Enumerated(EnumType.STRING)
    @Column(name = "content_type", nullable = false)
    private ContentType contentType;

    @Column(name = "content_url", length = 500)
    private String contentUrl;

    @Column(name = "content_text", columnDefinition = "LONGTEXT")
    private String contentText;

    @Column(name = "duration_minutes")
    private Integer durationMinutes;

    @Enumerated(EnumType.STRING)
    @Column(name = "difficulty_level")
    private DifficultyLevel difficultyLevel = DifficultyLevel.BEGINNER;

    @Column(name = "views_count")
    private Long viewsCount = 0L;

    @Column(name = "is_premium")
    private Boolean isPremium = false;

    @Column(name = "is_active")
    private Boolean isActive = true;

    @Column(name = "created_at", updatable = false)
    private LocalDateTime createdAt;

    @Column(name = "updated_at")
    private LocalDateTime updatedAt;

    // Constructors
    public StudyMaterial() {}

    public StudyMaterial(Long id, String title, String description, Category category, ContentType contentType,
                         String contentUrl, String contentText, Integer durationMinutes,
                         DifficultyLevel difficultyLevel, Long viewsCount, Boolean isPremium,
                         Boolean isActive, LocalDateTime createdAt, LocalDateTime updatedAt) {
        this.id = id;
        this.title = title;
        this.description = description;
        this.category = category;
        this.contentType = contentType;
        this.contentUrl = contentUrl;
        this.contentText = contentText;
        this.durationMinutes = durationMinutes;
        this.difficultyLevel = difficultyLevel;
        this.viewsCount = viewsCount;
        this.isPremium = isPremium;
        this.isActive = isActive;
        this.createdAt = createdAt;
        this.updatedAt = updatedAt;
    }

    // Lifecycle Hooks (Merged Cleanly)
    @PrePersist
    protected void onCreate() {
        validateContent();
        createdAt = LocalDateTime.now();
        updatedAt = LocalDateTime.now();
        if (viewsCount == null) viewsCount = 0L;
    }

    @PreUpdate
    protected void onUpdate() {
        validateContent();
        updatedAt = LocalDateTime.now();
    }

    // Validation Method (Improved)
    private void validateContent() {
        if (contentType == null) {
            throw new RuntimeException("Content type is required");
        }

        if (contentType == ContentType.TEXT) {
            if (contentText == null || contentText.trim().isEmpty()) {
                throw new RuntimeException("Text content required");
            }
        } else {
            if (contentUrl == null || contentUrl.trim().isEmpty()) {
                throw new RuntimeException("Content URL required");
            }
        }
    }

    // Helper methods
    public void incrementViewCount() {
        if (this.viewsCount == null) {
            this.viewsCount = 1L;
        } else {
            this.viewsCount++;
        }
    }

    // Getters & Setters (unchanged)
    public Long getId() { return id; }
    public String getTitle() { return title; }
    public String getDescription() { return description; }
    public Category getCategory() { return category; }
    public ContentType getContentType() { return contentType; }
    public String getContentUrl() { return contentUrl; }
    public String getContentText() { return contentText; }
    public Integer getDurationMinutes() { return durationMinutes; }
    public DifficultyLevel getDifficultyLevel() { return difficultyLevel; }
    public Long getViewsCount() { return viewsCount; }
    public Boolean getIsPremium() { return isPremium; }
    public Boolean getIsActive() { return isActive; }
    public LocalDateTime getCreatedAt() { return createdAt; }
    public LocalDateTime getUpdatedAt() { return updatedAt; }

    public void setId(Long id) { this.id = id; }
    public void setTitle(String title) { this.title = title; }
    public void setDescription(String description) { this.description = description; }
    public void setCategory(Category category) { this.category = category; }
    public void setContentType(ContentType contentType) { this.contentType = contentType; }
    public void setContentUrl(String contentUrl) { this.contentUrl = contentUrl; }
    public void setContentText(String contentText) { this.contentText = contentText; }
    public void setDurationMinutes(Integer durationMinutes) { this.durationMinutes = durationMinutes; }
    public void setDifficultyLevel(DifficultyLevel difficultyLevel) { this.difficultyLevel = difficultyLevel; }
    public void setViewsCount(Long viewsCount) { this.viewsCount = viewsCount; }
    public void setIsPremium(Boolean isPremium) { this.isPremium = isPremium; }
    public void setIsActive(Boolean isActive) { this.isActive = isActive; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
    public void setUpdatedAt(LocalDateTime updatedAt) { this.updatedAt = updatedAt; }
}