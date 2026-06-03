// backend/src/main/java/com/trainyourmind/model/Question.java

package com.trainyourmind.model;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;

@Entity
@Table(name = "questions")
@NoArgsConstructor
@AllArgsConstructor
public class Question {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "question_text", columnDefinition = "TEXT", nullable = false)
    private String questionText;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "category_id", nullable = false)
    private Category category;

    @Enumerated(EnumType.STRING)
    @Column(name = "difficulty_level")
    private DifficultyLevel difficultyLevel = DifficultyLevel.INTERMEDIATE;

    @Enumerated(EnumType.STRING)
    @Column(name = "question_type")
    private QuestionType questionType = QuestionType.MCQ_SINGLE;

    @Column(columnDefinition = "TEXT")
    private String explanation;

    private Double marks = 1.0;

    @Column(name = "is_active")
    private Boolean isActive = true;

    @Column(name = "created_at")
    private LocalDateTime createdAt;

    @Column(name = "updated_at")
    private LocalDateTime updatedAt;

    @OneToMany(mappedBy = "question", cascade = CascadeType.ALL, fetch = FetchType.LAZY)
    @OrderBy("displayOrder ASC")
    private List<QuestionOption> options = new ArrayList<>();

    @OneToMany(mappedBy = "question")
    @JsonIgnore
    private List<UserAnswer> userAnswers;

    @PrePersist
    protected void onCreate() {
        createdAt = LocalDateTime.now();
        updatedAt = LocalDateTime.now();
    }

    @PreUpdate
    protected void onUpdate() {
        updatedAt = LocalDateTime.now();
    }

    // Getters
    public Long getId() {
        return id;
    }

    public String getQuestionText() {
        return questionText;
    }

    public Category getCategory() {
        return category;
    }

    public DifficultyLevel getDifficultyLevel() {
        return difficultyLevel;
    }

    public QuestionType getQuestionType() {
        return questionType;
    }

    public String getExplanation() {
        return explanation;
    }

    public Double getMarks() {
        return marks;
    }

    public Boolean getIsActive() {
        return isActive;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public LocalDateTime getUpdatedAt() {
        return updatedAt;
    }

    public List<QuestionOption> getOptions() {
        return options;
    }

    public List<UserAnswer> getUserAnswers() {
        return userAnswers;
    }

    // Setters
    public void setId(Long id) {
        this.id = id;
    }

    public void setQuestionText(String questionText) {
        this.questionText = questionText;
    }

    public void setCategory(Category category) {
        this.category = category;
    }

    public void setDifficultyLevel(DifficultyLevel difficultyLevel) {
        this.difficultyLevel = difficultyLevel;
    }

    public void setQuestionType(QuestionType questionType) {
        this.questionType = questionType;
    }

    public void setExplanation(String explanation) {
        this.explanation = explanation;
    }

    public void setMarks(Double marks) {
        this.marks = marks;
    }

    public void setIsActive(Boolean isActive) {
        this.isActive = isActive;
    }

    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }

    public void setUpdatedAt(LocalDateTime updatedAt) {
        this.updatedAt = updatedAt;
    }

    public void setOptions(List<QuestionOption> options) {
        this.options = options;
    }

    public void setUserAnswers(List<UserAnswer> userAnswers) {
        this.userAnswers = userAnswers;
    }

    // Helper method to get correct options
    public List<QuestionOption> getCorrectOptions() {
        return options.stream()
                .filter(QuestionOption::isCorrectOption)
                .collect(Collectors.toList());
    }

    // Helper method to check if answer is correct (for single choice)
    public boolean isCorrectAnswer(Long optionId) {
        return options.stream()
                .filter(QuestionOption::isCorrectOption)
                .anyMatch(opt -> opt.getId().equals(optionId));
    }

    // Helper method to check if answers are correct (for multiple choice)
    public boolean areCorrectAnswers(List<Long> optionIds) {
        List<Long> correctOptionIds = getCorrectOptions().stream()
                .map(QuestionOption::getId)
                .toList();
        return optionIds.size() == correctOptionIds.size() &&
                optionIds.containsAll(correctOptionIds);
    }
}