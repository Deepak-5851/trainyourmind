// backend/src/main/java/com/trainyourmind/model/UserBookmark.java

package com.trainyourmind.model;

import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;
import com.fasterxml.jackson.annotation.JsonIgnore;
import java.time.LocalDateTime;

@Entity
@Table(name = "user_bookmarks",
        uniqueConstraints = {
                @UniqueConstraint(columnNames = {"user_id", "study_material_id"}),
                @UniqueConstraint(columnNames = {"user_id", "video_id"}),
                @UniqueConstraint(columnNames = {"user_id", "question_id"})
        })
@Data
@NoArgsConstructor
@AllArgsConstructor
public class UserBookmark {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    @JsonIgnore
    private User user;

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public User getUser() {
        return user;
    }

    public void setUser(User user) {
        this.user = user;
    }

    public StudyMaterial getStudyMaterial() {
        return studyMaterial;
    }

    public void setStudyMaterial(StudyMaterial studyMaterial) {
        this.studyMaterial = studyMaterial;
    }

    public Video getVideo() {
        return video;
    }

    public void setVideo(Video video) {
        this.video = video;
    }

    public Question getQuestion() {
        return question;
    }

    public void setQuestion(Question question) {
        this.question = question;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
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

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "study_material_id")
    private StudyMaterial studyMaterial;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "video_id")
    private Video video;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "question_id")
    private Question question;

    @Column(name = "created_at")
    private LocalDateTime createdAt;

    @Column(name = "notes", length = 500)
    private String notes; // Optional notes user wants to add to bookmark

    @Column(name = "tags")
    private String tags; // Comma-separated tags for organizing bookmarks

    @PrePersist
    protected void onCreate() {
        createdAt = LocalDateTime.now();
    }

    // Helper method to get bookmark type
    public String getBookmarkType() {
        if (studyMaterial != null) {
            return "STUDY_MATERIAL";
        } else if (video != null) {
            return "VIDEO";
        } else if (question != null) {
            return "QUESTION";
        }
        return "UNKNOWN";
    }

    // Helper method to get bookmarked item title
    public String getItemTitle() {
        if (studyMaterial != null) {
            return studyMaterial.getTitle();
        } else if (video != null) {
            return video.getTitle();
        } else if (question != null) {
            return question.getQuestionText();
        }
        return null;
    }

    // Helper method to get bookmarked item ID
    public Long getItemId() {
        if (studyMaterial != null) {
            return studyMaterial.getId();
        } else if (video != null) {
            return video.getId();
        } else if (question != null) {
            return question.getId();
        }
        return null;
    }
}