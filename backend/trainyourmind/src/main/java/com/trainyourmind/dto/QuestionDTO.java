// backend/src/main/java/com/trainyourmind/dto/QuestionDTO.java

package com.trainyourmind.dto;

import com.trainyourmind.model.DifficultyLevel;
import com.trainyourmind.model.Question;
import com.trainyourmind.model.QuestionType;
import com.fasterxml.jackson.annotation.JsonInclude;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;

@JsonInclude(JsonInclude.Include.NON_NULL)
public class QuestionDTO {
    private Long id;
    private String questionText;
    private String questionTextHtml;
    private Long categoryId;
    private String categoryName;
    private DifficultyLevel difficultyLevel;
    private String difficultyLevelDisplay;
    private QuestionType questionType;
    private String questionTypeDisplay;
    private String explanation;
    private String explanationHtml;
    private Double marks;
    private Double negativeMarks;
    private Boolean isActive;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
    private List<QuestionOptionDTO> options;
    private List<Long> correctOptionIds;
    private Integer totalOptions;
    private Long timesUsed;
    private Long timesAnswered;
    private Long timesCorrect;
    private Double correctPercentage;
    private Double averageTimeTaken;
    private List<OptionStatDTO> optionStatistics;
    private Boolean isBookmarked;
    private Boolean isAttempted;
    private Boolean wasCorrect;
    private Long selectedOptionId;
    private List<Long> selectedOptionIds;
    private Integer timeTaken;
    private Integer questionNumber;
    private String testSection;
    private Boolean isAnswered;
    private Boolean isMarkedForReview;
    private String[] tags;
    private String source;
    private Integer yearAsked;
    private String examType;
    private String language;
    private String hint;
    private String referenceUrl;

    // Constructors
    public QuestionDTO() {
        this.options = new ArrayList<>();
        this.correctOptionIds = new ArrayList<>();
        this.selectedOptionIds = new ArrayList<>();
        this.optionStatistics = new ArrayList<>();
    }

    // Getters and Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getQuestionText() { return questionText; }
    public void setQuestionText(String questionText) { this.questionText = questionText; }

    public String getQuestionTextHtml() { return questionTextHtml; }
    public void setQuestionTextHtml(String questionTextHtml) { this.questionTextHtml = questionTextHtml; }

    public Long getCategoryId() { return categoryId; }
    public void setCategoryId(Long categoryId) { this.categoryId = categoryId; }

    public String getCategoryName() { return categoryName; }
    public void setCategoryName(String categoryName) { this.categoryName = categoryName; }

    public DifficultyLevel getDifficultyLevel() { return difficultyLevel; }
    public void setDifficultyLevel(DifficultyLevel difficultyLevel) {
        this.difficultyLevel = difficultyLevel;
        setDifficultyLevelDisplay();
    }

    public String getDifficultyLevelDisplay() { return difficultyLevelDisplay; }
    public void setDifficultyLevelDisplay(String difficultyLevelDisplay) { this.difficultyLevelDisplay = difficultyLevelDisplay; }

    public QuestionType getQuestionType() { return questionType; }
    public void setQuestionType(QuestionType questionType) {
        this.questionType = questionType;
        setQuestionTypeDisplay();
    }

    public String getQuestionTypeDisplay() { return questionTypeDisplay; }
    public void setQuestionTypeDisplay(String questionTypeDisplay) { this.questionTypeDisplay = questionTypeDisplay; }

    public String getExplanation() { return explanation; }
    public void setExplanation(String explanation) { this.explanation = explanation; }

    public String getExplanationHtml() { return explanationHtml; }
    public void setExplanationHtml(String explanationHtml) { this.explanationHtml = explanationHtml; }

    public Double getMarks() { return marks; }
    public void setMarks(Double marks) { this.marks = marks; }

    public Double getNegativeMarks() { return negativeMarks; }
    public void setNegativeMarks(Double negativeMarks) { this.negativeMarks = negativeMarks; }

    public Boolean getIsActive() { return isActive; }
    public void setIsActive(Boolean isActive) { this.isActive = isActive; }

    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }

    public LocalDateTime getUpdatedAt() { return updatedAt; }
    public void setUpdatedAt(LocalDateTime updatedAt) { this.updatedAt = updatedAt; }

    public List<QuestionOptionDTO> getOptions() { return options; }
    public void setOptions(List<QuestionOptionDTO> options) {
        this.options = options;
        if (options != null) {
            this.totalOptions = options.size();
        }
    }

    public List<Long> getCorrectOptionIds() { return correctOptionIds; }
    public void setCorrectOptionIds(List<Long> correctOptionIds) { this.correctOptionIds = correctOptionIds; }

    public Integer getTotalOptions() { return totalOptions; }
    public void setTotalOptions(Integer totalOptions) { this.totalOptions = totalOptions; }

    public Long getTimesUsed() { return timesUsed; }
    public void setTimesUsed(Long timesUsed) { this.timesUsed = timesUsed; }

    public Long getTimesAnswered() { return timesAnswered; }
    public void setTimesAnswered(Long timesAnswered) { this.timesAnswered = timesAnswered; }

    public Long getTimesCorrect() { return timesCorrect; }
    public void setTimesCorrect(Long timesCorrect) { this.timesCorrect = timesCorrect; }

    public Double getCorrectPercentage() { return correctPercentage; }
    public void setCorrectPercentage(Double correctPercentage) { this.correctPercentage = correctPercentage; }

    public Double getAverageTimeTaken() { return averageTimeTaken; }
    public void setAverageTimeTaken(Double averageTimeTaken) { this.averageTimeTaken = averageTimeTaken; }

    public List<OptionStatDTO> getOptionStatistics() { return optionStatistics; }
    public void setOptionStatistics(List<OptionStatDTO> optionStatistics) { this.optionStatistics = optionStatistics; }

    public Boolean getIsBookmarked() { return isBookmarked; }
    public void setIsBookmarked(Boolean isBookmarked) { this.isBookmarked = isBookmarked; }

    public Boolean getIsAttempted() { return isAttempted; }
    public void setIsAttempted(Boolean isAttempted) { this.isAttempted = isAttempted; }

    public Boolean getWasCorrect() { return wasCorrect; }
    public void setWasCorrect(Boolean wasCorrect) { this.wasCorrect = wasCorrect; }

    public Long getSelectedOptionId() { return selectedOptionId; }
    public void setSelectedOptionId(Long selectedOptionId) { this.selectedOptionId = selectedOptionId; }

    public List<Long> getSelectedOptionIds() { return selectedOptionIds; }
    public void setSelectedOptionIds(List<Long> selectedOptionIds) { this.selectedOptionIds = selectedOptionIds; }

    public Integer getTimeTaken() { return timeTaken; }
    public void setTimeTaken(Integer timeTaken) { this.timeTaken = timeTaken; }

    public Integer getQuestionNumber() { return questionNumber; }
    public void setQuestionNumber(Integer questionNumber) { this.questionNumber = questionNumber; }

    public String getTestSection() { return testSection; }
    public void setTestSection(String testSection) { this.testSection = testSection; }

    public Boolean getIsAnswered() { return isAnswered; }
    public void setIsAnswered(Boolean isAnswered) { this.isAnswered = isAnswered; }

    public Boolean getIsMarkedForReview() { return isMarkedForReview; }
    public void setIsMarkedForReview(Boolean isMarkedForReview) { this.isMarkedForReview = isMarkedForReview; }

    public String[] getTags() { return tags; }
    public void setTags(String[] tags) { this.tags = tags; }

    public String getSource() { return source; }
    public void setSource(String source) { this.source = source; }

    public Integer getYearAsked() { return yearAsked; }
    public void setYearAsked(Integer yearAsked) { this.yearAsked = yearAsked; }

    public String getExamType() { return examType; }
    public void setExamType(String examType) { this.examType = examType; }

    public String getLanguage() { return language; }
    public void setLanguage(String language) { this.language = language; }

    public String getHint() { return hint; }
    public void setHint(String hint) { this.hint = hint; }

    public String getReferenceUrl() { return referenceUrl; }
    public void setReferenceUrl(String referenceUrl) { this.referenceUrl = referenceUrl; }

    // Helper methods
    private void setDifficultyLevelDisplay() {
        if (difficultyLevel != null) {
            switch (difficultyLevel) {
                case BEGINNER:
                    this.difficultyLevelDisplay = "Beginner";
                    break;
                case INTERMEDIATE:
                    this.difficultyLevelDisplay = "Intermediate";
                    break;
                case ADVANCED:
                    this.difficultyLevelDisplay = "Advanced";
                    break;
                default:
                    this.difficultyLevelDisplay = difficultyLevel.name();
            }
        }
    }

    private void setQuestionTypeDisplay() {
        if (questionType != null) {
            switch (questionType) {
                case MCQ_SINGLE:
                    this.questionTypeDisplay = "Single Correct";
                    break;
                case MCQ_MULTIPLE:
                    this.questionTypeDisplay = "Multiple Correct";
                    break;
                case TRUE_FALSE:
                    this.questionTypeDisplay = "True/False";
                    break;
                default:
                    this.questionTypeDisplay = questionType.name();
            }
        }
    }

    public void setDisplayNames() {
        setDifficultyLevelDisplay();
        setQuestionTypeDisplay();
    }

    public void extractCorrectOptionIds() {
        if (options != null && !options.isEmpty()) {
            this.correctOptionIds = options.stream()
                    .filter(opt -> Boolean.TRUE.equals(opt.getIsCorrect()))
                    .map(QuestionOptionDTO::getId)
                    .collect(Collectors.toList());
        }
    }

    // Static factory method
    public static QuestionDTO fromEntity(Question question) {
        return fromEntity(question, false, null);
    }

    public static QuestionDTO fromEntity(Question question, boolean hideAnswers, Long userId) {
        if (question == null) return null;

        QuestionDTO dto = new QuestionDTO();
        dto.setId(question.getId());
        dto.setQuestionText(question.getQuestionText());

        if (question.getCategory() != null) {
            dto.setCategoryId(question.getCategory().getId());
            dto.setCategoryName(question.getCategory().getName());
        }

        dto.setDifficultyLevel(question.getDifficultyLevel());
        dto.setQuestionType(question.getQuestionType());
        dto.setExplanation(question.getExplanation());
        dto.setMarks(question.getMarks());
        dto.setIsActive(question.getIsActive());
        dto.setCreatedAt(question.getCreatedAt());
        dto.setUpdatedAt(question.getUpdatedAt());

        if (question.getOptions() != null && !question.getOptions().isEmpty()) {
            if (hideAnswers) {
                dto.setOptions(question.getOptions().stream()
                        .map(QuestionOptionDTO::fromEntityWithoutAnswer)
                        .collect(Collectors.toList()));
            } else {
                dto.setOptions(question.getOptions().stream()
                        .map(QuestionOptionDTO::fromEntity)
                        .collect(Collectors.toList()));
                dto.extractCorrectOptionIds();
            }
        }

        dto.setDisplayNames();
        return dto;
    }

    // Nested class for option statistics
    public static class OptionStatDTO {
        private Long optionId;
        private String optionText;
        private String optionLabel;
        private Long selectionCount;
        private Double selectionPercentage;
        private Boolean isCorrect;

        public OptionStatDTO() {}

        public Long getOptionId() { return optionId; }
        public void setOptionId(Long optionId) { this.optionId = optionId; }

        public String getOptionText() { return optionText; }
        public void setOptionText(String optionText) { this.optionText = optionText; }

        public String getOptionLabel() { return optionLabel; }
        public void setOptionLabel(String optionLabel) { this.optionLabel = optionLabel; }

        public Long getSelectionCount() { return selectionCount; }
        public void setSelectionCount(Long selectionCount) { this.selectionCount = selectionCount; }

        public Double getSelectionPercentage() { return selectionPercentage; }
        public void setSelectionPercentage(Double selectionPercentage) { this.selectionPercentage = selectionPercentage; }

        public Boolean getIsCorrect() { return isCorrect; }
        public void setIsCorrect(Boolean isCorrect) { this.isCorrect = isCorrect; }
    }
}