// backend/src/main/java/com/trainyourmind/model/UserProgress.java

package com.trainyourmind.model;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "user_progress",
        uniqueConstraints = {
                @UniqueConstraint(columnNames = {"user_id", "study_material_id"}),
                @UniqueConstraint(columnNames = {"user_id", "video_id"})
        })
public class UserProgress {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private LocalDateTime createdAt;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "study_material_id")
    private StudyMaterial studyMaterial;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "video_id")
    private Video video;

    @Column(name = "progress_percentage")
    private Integer progressPercentage = 0;

    @Column(name = "last_accessed")
    private LocalDateTime lastAccessed;

    @Column(name = "is_completed")
    private Boolean isCompleted = false;

    @Column(name = "completed_at")
    private LocalDateTime completedAt;

    @Column(name = "time_spent_minutes")
    private Integer timeSpentMinutes = 0;

    // Constructors
    public UserProgress() {}

    // Getters
    public Long getId() { return id; }
    public User getUser() { return user; }
    public StudyMaterial getStudyMaterial() { return studyMaterial; }
    public Video getVideo() { return video; }
    public Integer getProgressPercentage() { return progressPercentage; }
    public LocalDateTime getLastAccessed() { return lastAccessed; }
    public Boolean getIsCompleted() { return isCompleted; }
    public LocalDateTime getCompletedAt() { return completedAt; }
    public Integer getTimeSpentMinutes() { return timeSpentMinutes; }

    // Setters
    public void setId(Long id) { this.id = id; }
    public void setUser(User user) { this.user = user; }
    public void setStudyMaterial(StudyMaterial studyMaterial) { this.studyMaterial = studyMaterial; }
    public void setVideo(Video video) { this.video = video; }
    public void setProgressPercentage(Integer progressPercentage) { this.progressPercentage = progressPercentage; }
    public void setLastAccessed(LocalDateTime lastAccessed) { this.lastAccessed = lastAccessed; }
    public void setIsCompleted(Boolean isCompleted) { this.isCompleted = isCompleted; }
    public void setCompletedAt(LocalDateTime completedAt) { this.completedAt = completedAt; }
    public void setTimeSpentMinutes(Integer timeSpentMinutes) { this.timeSpentMinutes = timeSpentMinutes; }

    @PrePersist
    protected void onCreate() {
        lastAccessed = LocalDateTime.now();
    }

    @PreUpdate
    protected void onUpdate() {
        lastAccessed = LocalDateTime.now();
        if (Boolean.TRUE.equals(isCompleted) && completedAt == null) {
            completedAt = LocalDateTime.now();
        }
    }

    public void updateProgress(Integer newProgress) {
        this.progressPercentage = Math.min(100, newProgress);
        if (this.progressPercentage >= 100) {
            this.isCompleted = true;
            this.completedAt = LocalDateTime.now();
        }
    }
}