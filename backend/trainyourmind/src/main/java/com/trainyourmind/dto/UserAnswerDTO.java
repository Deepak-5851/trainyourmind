// backend/src/main/java/com/trainyourmind/dto/UserAnswerDTO.java
package com.trainyourmind.dto;

import com.trainyourmind.model.UserAnswer;
import com.fasterxml.jackson.annotation.JsonInclude;

@JsonInclude(JsonInclude.Include.NON_NULL)
public class UserAnswerDTO {
    private Long id;
    private Long questionId;
    private String questionText;
    private Long selectedOptionId;
    private String selectedOptionText;
    private Boolean isCorrect;
    private Double marksObtained;
    private Integer timeTakenSeconds;
    private String correctOptionText;
    private String explanation;
    private Double questionMarks;

    public UserAnswerDTO() {}

    // Getters
    public Long getId() { return id; }
    public Long getQuestionId() { return questionId; }
    public String getQuestionText() { return questionText; }
    public Long getSelectedOptionId() { return selectedOptionId; }
    public String getSelectedOptionText() { return selectedOptionText; }
    public Boolean getIsCorrect() { return isCorrect; }
    public Double getMarksObtained() { return marksObtained; }
    public Integer getTimeTakenSeconds() { return timeTakenSeconds; }
    public String getCorrectOptionText() { return correctOptionText; }
    public String getExplanation() { return explanation; }
    public Double getQuestionMarks() { return questionMarks; }

    // Setters
    public void setId(Long id) { this.id = id; }
    public void setQuestionId(Long questionId) { this.questionId = questionId; }
    public void setQuestionText(String questionText) { this.questionText = questionText; }
    public void setSelectedOptionId(Long selectedOptionId) { this.selectedOptionId = selectedOptionId; }
    public void setSelectedOptionText(String selectedOptionText) { this.selectedOptionText = selectedOptionText; }
    public void setIsCorrect(Boolean isCorrect) { this.isCorrect = isCorrect; }
    public void setMarksObtained(Double marksObtained) { this.marksObtained = marksObtained; }
    public void setTimeTakenSeconds(Integer timeTakenSeconds) { this.timeTakenSeconds = timeTakenSeconds; }
    public void setCorrectOptionText(String correctOptionText) { this.correctOptionText = correctOptionText; }
    public void setExplanation(String explanation) { this.explanation = explanation; }
    public void setQuestionMarks(Double questionMarks) { this.questionMarks = questionMarks; }

    public static UserAnswerDTO fromEntity(UserAnswer answer) {
        if (answer == null) return null;

        UserAnswerDTO dto = new UserAnswerDTO();
        dto.setId(answer.getId());

        if (answer.getQuestion() != null) {
            dto.setQuestionId(answer.getQuestion().getId());
            dto.setQuestionText(answer.getQuestion().getQuestionText());
            dto.setExplanation(answer.getQuestion().getExplanation());
            dto.setQuestionMarks(answer.getQuestion().getMarks());

            // Get correct option text
            if (answer.getQuestion().getOptions() != null) {
                String correctText = answer.getQuestion().getOptions().stream()
                        .filter(opt -> Boolean.TRUE.equals(opt.getIsCorrect()))
                        .map(opt -> opt.getOptionText())
                        .findFirst()
                        .orElse(null);
                dto.setCorrectOptionText(correctText);
            }
        }

        if (answer.getSelectedOption() != null) {
            dto.setSelectedOptionId(answer.getSelectedOption().getId());
            dto.setSelectedOptionText(answer.getSelectedOption().getOptionText());
        }

        dto.setIsCorrect(answer.getIsCorrect());
        dto.setMarksObtained(answer.getMarksObtained());
        dto.setTimeTakenSeconds(answer.getTimeTakenSeconds());

        return dto;
    }
}