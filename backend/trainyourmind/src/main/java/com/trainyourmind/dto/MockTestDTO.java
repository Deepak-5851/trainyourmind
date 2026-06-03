// backend/src/main/java/com/trainyourmind/dto/MockTestDTO.java
package com.trainyourmind.dto;

import com.trainyourmind.model.MockTest;
import com.trainyourmind.model.DifficultyLevel;
import com.fasterxml.jackson.annotation.JsonInclude;
import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@JsonInclude(JsonInclude.Include.NON_NULL)
public class MockTestDTO {
    private Long id;
    private String title;
    private String description;
    private Long categoryId;
    private String categoryName;
    private Integer durationMinutes;
    private Integer totalQuestions;
    private Double totalMarks;
    private Double passingPercentage;
    private DifficultyLevel difficultyLevel;
    private String difficultyLevelDisplay;
    private Boolean isPremium;
    private Boolean isActive;
    private LocalDateTime createdAt;
    private List<Long> questionIds;
    private List<QuestionDTO> questions;
    private Integer attemptsCount;
    private Double averageScore;
    private Double passingRate;

    // Constructors
    public MockTestDTO() {}

    // Getters
    public Long getId() { return id; }
    public String getTitle() { return title; }
    public String getDescription() { return description; }
    public Long getCategoryId() { return categoryId; }
    public String getCategoryName() { return categoryName; }
    public Integer getDurationMinutes() { return durationMinutes; }
    public Integer getTotalQuestions() { return totalQuestions; }
    public Double getTotalMarks() { return totalMarks; }
    public Double getPassingPercentage() { return passingPercentage; }
    public DifficultyLevel getDifficultyLevel() { return difficultyLevel; }
    public String getDifficultyLevelDisplay() { return difficultyLevelDisplay; }
    public Boolean getIsPremium() { return isPremium; }
    public Boolean getIsActive() { return isActive; }
    public LocalDateTime getCreatedAt() { return createdAt; }
    public List<Long> getQuestionIds() { return questionIds; }
    public List<QuestionDTO> getQuestions() { return questions; }
    public Integer getAttemptsCount() { return attemptsCount; }
    public Double getAverageScore() { return averageScore; }
    public Double getPassingRate() { return passingRate; }

    // Setters
    public void setId(Long id) { this.id = id; }
    public void setTitle(String title) { this.title = title; }
    public void setDescription(String description) { this.description = description; }
    public void setCategoryId(Long categoryId) { this.categoryId = categoryId; }
    public void setCategoryName(String categoryName) { this.categoryName = categoryName; }
    public void setDurationMinutes(Integer durationMinutes) { this.durationMinutes = durationMinutes; }
    public void setTotalQuestions(Integer totalQuestions) { this.totalQuestions = totalQuestions; }
    public void setTotalMarks(Double totalMarks) { this.totalMarks = totalMarks; }
    public void setPassingPercentage(Double passingPercentage) { this.passingPercentage = passingPercentage; }
    public void setDifficultyLevel(DifficultyLevel difficultyLevel) { this.difficultyLevel = difficultyLevel; }
    public void setDifficultyLevelDisplay(String difficultyLevelDisplay) { this.difficultyLevelDisplay = difficultyLevelDisplay; }
    public void setIsPremium(Boolean isPremium) { this.isPremium = isPremium; }
    public void setIsActive(Boolean isActive) { this.isActive = isActive; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
    public void setQuestionIds(List<Long> questionIds) { this.questionIds = questionIds; }
    public void setQuestions(List<QuestionDTO> questions) { this.questions = questions; }
    public void setAttemptsCount(Integer attemptsCount) { this.attemptsCount = attemptsCount; }
    public void setAverageScore(Double averageScore) { this.averageScore = averageScore; }
    public void setPassingRate(Double passingRate) { this.passingRate = passingRate; }

    public void setDifficultyLevelDisplay() {
        if (difficultyLevel != null) {
            switch (difficultyLevel) {
                case BEGINNER: this.difficultyLevelDisplay = "Beginner"; break;
                case INTERMEDIATE: this.difficultyLevelDisplay = "Intermediate"; break;
                case ADVANCED: this.difficultyLevelDisplay = "Advanced"; break;
                default: this.difficultyLevelDisplay = difficultyLevel.name();
            }
        }
    }

    public static MockTestDTO fromEntity(MockTest mockTest) {
        if (mockTest == null) return null;

        MockTestDTO dto = new MockTestDTO();
        dto.setId(mockTest.getId());
        dto.setTitle(mockTest.getTitle());
        dto.setDescription(mockTest.getDescription());

        if (mockTest.getCategory() != null) {
            dto.setCategoryId(mockTest.getCategory().getId());
            dto.setCategoryName(mockTest.getCategory().getName());
        }

        dto.setDurationMinutes(mockTest.getDurationMinutes());
        dto.setTotalQuestions(mockTest.getTotalQuestions());
        dto.setTotalMarks(mockTest.getTotalMarks());
        dto.setPassingPercentage(mockTest.getPassingPercentage());
        dto.setDifficultyLevel(mockTest.getDifficultyLevel());
        dto.setIsPremium(mockTest.getIsPremium());
        dto.setIsActive(mockTest.getIsActive());
        dto.setCreatedAt(mockTest.getCreatedAt());
        dto.setDifficultyLevelDisplay();

        if (mockTest.getQuestions() != null && !mockTest.getQuestions().isEmpty()) {
            List<Long> ids = mockTest.getQuestions().stream()
                    .map(mtq -> mtq.getQuestion().getId())
                    .collect(Collectors.toList());
            dto.setQuestionIds(ids);
        }

        if (mockTest.getAttempts() != null) {
            dto.setAttemptsCount(mockTest.getAttempts().size());
        }

        return dto;
    }

    public static MockTestDTO fromEntityWithQuestions(MockTest mockTest) {
        MockTestDTO dto = fromEntity(mockTest);
        if (dto != null && mockTest.getQuestions() != null) {
            List<QuestionDTO> questionDTOs = mockTest.getQuestions().stream()
                    .sorted((a, b) -> a.getQuestionOrder().compareTo(b.getQuestionOrder()))
                    .map(mtq -> QuestionDTO.fromEntity(mtq.getQuestion(), false, null))
                    .collect(Collectors.toList());
            dto.setQuestions(questionDTOs);
        }
        return dto;
    }
}