// backend/src/main/java/com/trainyourmind/model/Video.java
package com.trainyourmind.model;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "videos")
public class Video {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 200)
    private String title;

    @Column(columnDefinition = "TEXT")
    private String description;

    @Column(name = "video_url", length = 500, nullable = false)
    private String videoUrl;

    @Column(name = "thumbnail_url", length = 500)
    private String thumbnailUrl;

    @Column(name = "video_provider", length = 50)
    private String videoProvider;

    @Column(name = "video_id", length = 100)
    private String videoId;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "category_id", nullable = false)
    private Category category;

    @Column(name = "duration_seconds")
    private Integer durationSeconds;  // Added: store duration in seconds

    @Column(name = "duration_minutes")
    private Integer durationMinutes;

    @Column(name = "views_count")
    private Long viewsCount = 0L;

    @Column(name = "is_premium")
    private Boolean isPremium = false;

    @Column(name = "is_active")
    private Boolean isActive = true;

    @Column(name = "created_at")
    private LocalDateTime createdAt;

    @Column(name = "updated_at")
    private LocalDateTime updatedAt;

    // Constructors
    public Video() {}

    public Video(Long id, String title, String description, String videoUrl, String thumbnailUrl,
                 String videoProvider, String videoId, Category category, Integer durationSeconds,
                 Integer durationMinutes, Long viewsCount, Boolean isPremium, Boolean isActive,
                 LocalDateTime createdAt, LocalDateTime updatedAt) {
        this.id = id;
        this.title = title;
        this.description = description;
        this.videoUrl = videoUrl;
        this.thumbnailUrl = thumbnailUrl;
        this.videoProvider = videoProvider;
        this.videoId = videoId;
        this.category = category;
        this.durationSeconds = durationSeconds;
        this.durationMinutes = durationMinutes;
        this.viewsCount = viewsCount;
        this.isPremium = isPremium;
        this.isActive = isActive;
        this.createdAt = createdAt;
        this.updatedAt = updatedAt;
    }

    // Getters
    public Long getId() { return id; }
    public String getTitle() { return title; }
    public String getDescription() { return description; }
    public String getVideoUrl() { return videoUrl; }
    public String getThumbnailUrl() { return thumbnailUrl; }
    public String getVideoProvider() { return videoProvider; }
    public String getVideoId() { return videoId; }
    public Category getCategory() { return category; }
    public Integer getDurationSeconds() { return durationSeconds; }
    public Integer getDurationMinutes() { return durationMinutes; }
    public Long getViewsCount() { return viewsCount; }
    public Boolean getIsPremium() { return isPremium; }
    public Boolean getIsActive() { return isActive; }
    public LocalDateTime getCreatedAt() { return createdAt; }
    public LocalDateTime getUpdatedAt() { return updatedAt; }

    // Setters
    public void setId(Long id) { this.id = id; }
    public void setTitle(String title) { this.title = title; }
    public void setDescription(String description) { this.description = description; }

    public void setVideoUrl(String videoUrl) {
        this.videoUrl = videoUrl;
        extractVideoInfo(videoUrl);
    }

    public void setThumbnailUrl(String thumbnailUrl) { this.thumbnailUrl = thumbnailUrl; }
    public void setVideoProvider(String videoProvider) { this.videoProvider = videoProvider; }
    public void setVideoId(String videoId) { this.videoId = videoId; }
    public void setCategory(Category category) { this.category = category; }
    public void setDurationSeconds(Integer durationSeconds) { this.durationSeconds = durationSeconds; }
    public void setDurationMinutes(Integer durationMinutes) { this.durationMinutes = durationMinutes; }
    public void setViewsCount(Long viewsCount) { this.viewsCount = viewsCount; }
    public void setIsPremium(Boolean isPremium) { this.isPremium = isPremium; }
    public void setIsActive(Boolean isActive) { this.isActive = isActive; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
    public void setUpdatedAt(LocalDateTime updatedAt) { this.updatedAt = updatedAt; }

    // Helper method to extract video info from URL
    private void extractVideoInfo(String url) {
        if (url == null || url.isEmpty()) return;

        if (url.contains("youtube.com") || url.contains("youtu.be")) {
            this.videoProvider = "YOUTUBE";
            String extractedId = null;

            if (url.contains("youtu.be/")) {
                extractedId = url.substring(url.lastIndexOf("/") + 1);
                if (extractedId.contains("?")) {
                    extractedId = extractedId.substring(0, extractedId.indexOf("?"));
                }
            } else if (url.contains("v=")) {
                extractedId = url.substring(url.indexOf("v=") + 2);
                if (extractedId.contains("&")) {
                    extractedId = extractedId.substring(0, extractedId.indexOf("&"));
                }
            } else if (url.contains("embed/")) {
                extractedId = url.substring(url.indexOf("embed/") + 6);
                if (extractedId.contains("?")) {
                    extractedId = extractedId.substring(0, extractedId.indexOf("?"));
                }
            }
            this.videoId = extractedId;

        } else if (url.contains("vimeo.com")) {
            this.videoProvider = "VIMEO";
            String extractedId = url.substring(url.lastIndexOf("/") + 1);
            if (extractedId.contains("?")) {
                extractedId = extractedId.substring(0, extractedId.indexOf("?"));
            }
            this.videoId = extractedId;

        } else {
            this.videoProvider = "OTHER";
            this.videoId = null;
        }
    }

    // Get embed URL for iframe
    public String getEmbedUrl() {
        if (videoProvider == null || videoId == null) return videoUrl;

        switch (videoProvider) {
            case "YOUTUBE":
                return "https://www.youtube.com/embed/" + videoId;
            case "VIMEO":
                return "https://player.vimeo.com/video/" + videoId;
            default:
                return videoUrl;
        }
    }

    // Get thumbnail URL from provider
    public String getProviderThumbnailUrl() {
        if (videoProvider == null || videoId == null) return thumbnailUrl;

        switch (videoProvider) {
            case "YOUTUBE":
                return "https://img.youtube.com/vi/" + videoId + "/hqdefault.jpg";
            case "VIMEO":
                return "https://vumbnail.com/" + videoId + ".jpg";
            default:
                return thumbnailUrl;
        }
    }

    // Lifecycle methods
    @PrePersist
    protected void onCreate() {
        createdAt = LocalDateTime.now();
        updatedAt = LocalDateTime.now();
        if (durationSeconds != null && durationMinutes == null) {
            durationMinutes = durationSeconds / 60;
        }
    }

    @PreUpdate
    protected void onUpdate() {
        updatedAt = LocalDateTime.now();
        if (durationSeconds != null && durationMinutes == null) {
            durationMinutes = durationSeconds / 60;
        }
    }

    // Helper methods
    public void incrementViewCount() {
        this.viewsCount = (this.viewsCount == null ? 1 : this.viewsCount + 1);
    }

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