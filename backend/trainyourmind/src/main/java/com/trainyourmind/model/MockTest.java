// backend/src/main/java/com/trainyourmind/model/MockTest.java
package com.trainyourmind.model;

import jakarta.persistence.*;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "mock_tests")
public class MockTest {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 200)
    private String title;

    @Column(columnDefinition = "TEXT")
    private String description;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "category_id", nullable = false)
    private Category category;

    @Column(name = "duration_minutes", nullable = false)
    private Integer durationMinutes;

    @Column(name = "total_questions", nullable = false)
    private Integer totalQuestions;

    @Column(name = "total_marks")
    private Double totalMarks;

    @Column(name = "passing_percentage")
    private Double passingPercentage = 40.0;

    @Enumerated(EnumType.STRING)
    @Column(name = "difficulty_level")
    private DifficultyLevel difficultyLevel = DifficultyLevel.INTERMEDIATE;

    @Column(name = "is_premium")
    private Boolean isPremium = false;

    @Column(name = "is_active")
    private Boolean isActive = true;

    @Column(name = "created_at")
    private LocalDateTime createdAt;

    @Column(name = "updated_at")
    private LocalDateTime updatedAt;

    @OneToMany(mappedBy = "mockTest", cascade = CascadeType.ALL, fetch = FetchType.LAZY)
    private List<MockTestQuestion> questions = new ArrayList<>();

    @OneToMany(mappedBy = "mockTest", cascade = CascadeType.ALL, fetch = FetchType.LAZY)
    private List<TestAttempt> attempts = new ArrayList<>();

    // Constructors
    public MockTest() {}

    public MockTest(Long id, String title, String description, Category category, Integer durationMinutes,
                    Integer totalQuestions, Double totalMarks, Double passingPercentage,
                    DifficultyLevel difficultyLevel, Boolean isPremium, Boolean isActive,
                    LocalDateTime createdAt, LocalDateTime updatedAt, List<MockTestQuestion> questions,
                    List<TestAttempt> attempts) {
        this.id = id;
        this.title = title;
        this.description = description;
        this.category = category;
        this.durationMinutes = durationMinutes;
        this.totalQuestions = totalQuestions;
        this.totalMarks = totalMarks;
        this.passingPercentage = passingPercentage;
        this.difficultyLevel = difficultyLevel;
        this.isPremium = isPremium;
        this.isActive = isActive;
        this.createdAt = createdAt;
        this.updatedAt = updatedAt;
        this.questions = questions;
        this.attempts = attempts;
    }

    // Getters
    public Long getId() { return id; }
    public String getTitle() { return title; }
    public String getDescription() { return description; }
    public Category getCategory() { return category; }
    public Integer getDurationMinutes() { return durationMinutes; }
    public Integer getTotalQuestions() { return totalQuestions; }
    public Double getTotalMarks() { return totalMarks; }
    public Double getPassingPercentage() { return passingPercentage; }
    public DifficultyLevel getDifficultyLevel() { return difficultyLevel; }
    public Boolean getIsPremium() { return isPremium; }
    public Boolean getIsActive() { return isActive; }
    public LocalDateTime getCreatedAt() { return createdAt; }
    public LocalDateTime getUpdatedAt() { return updatedAt; }
    public List<MockTestQuestion> getQuestions() { return questions; }
    public List<TestAttempt> getAttempts() { return attempts; }

    // Setters
    public void setId(Long id) { this.id = id; }
    public void setTitle(String title) { this.title = title; }
    public void setDescription(String description) { this.description = description; }
    public void setCategory(Category category) { this.category = category; }
    public void setDurationMinutes(Integer durationMinutes) { this.durationMinutes = durationMinutes; }
    public void setTotalQuestions(Integer totalQuestions) { this.totalQuestions = totalQuestions; }
    public void setTotalMarks(Double totalMarks) { this.totalMarks = totalMarks; }
    public void setPassingPercentage(Double passingPercentage) { this.passingPercentage = passingPercentage; }
    public void setDifficultyLevel(DifficultyLevel difficultyLevel) { this.difficultyLevel = difficultyLevel; }
    public void setIsPremium(Boolean isPremium) { this.isPremium = isPremium; }
    public void setIsActive(Boolean isActive) { this.isActive = isActive; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
    public void setUpdatedAt(LocalDateTime updatedAt) { this.updatedAt = updatedAt; }
    public void setQuestions(List<MockTestQuestion> questions) { this.questions = questions; }
    public void setAttempts(List<TestAttempt> attempts) { this.attempts = attempts; }

    @PrePersist
    protected void onCreate() {
        createdAt = LocalDateTime.now();
        updatedAt = LocalDateTime.now();
    }

    @PreUpdate
    protected void onUpdate() {
        updatedAt = LocalDateTime.now();
    }

    public void calculateTotalMarks() {
        if (questions != null && !questions.isEmpty()) {
            this.totalMarks = questions.stream()
                    .mapToDouble(q -> q.getQuestion().getMarks() != null ? q.getQuestion().getMarks() : 1.0)
                    .sum();
        }
    }

    public void incrementAttemptCount() {
        // This can be used for analytics
    }
}