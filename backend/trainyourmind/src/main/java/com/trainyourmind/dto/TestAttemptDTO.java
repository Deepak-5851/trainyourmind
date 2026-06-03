// backend/src/main/java/com/trainyourmind/dto/TestAttemptDTO.java
package com.trainyourmind.dto;

import com.trainyourmind.model.TestAttempt;
import com.trainyourmind.model.TestStatus;
import com.fasterxml.jackson.annotation.JsonInclude;
import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@JsonInclude(JsonInclude.Include.NON_NULL)
public class TestAttemptDTO {
    private Long id;
    private Long userId;
    private String username;
    private Long mockTestId;
    private String mockTestTitle;
    private LocalDateTime startTime;
    private LocalDateTime endTime;
    private Double scoreObtained;
    private Double totalMarks;
    private Double percentage;
    private Boolean isPassed;
    private TestStatus status;
    private List<UserAnswerDTO> answers;
    private Integer timeTakenSeconds;
    private Integer correctAnswers;
    private Integer incorrectAnswers;
    private Integer skippedAnswers;

    public TestAttemptDTO() {}

    // Getters
    public Long getId() { return id; }
    public Long getUserId() { return userId; }
    public String getUsername() { return username; }
    public Long getMockTestId() { return mockTestId; }
    public String getMockTestTitle() { return mockTestTitle; }
    public LocalDateTime getStartTime() { return startTime; }
    public LocalDateTime getEndTime() { return endTime; }
    public Double getScoreObtained() { return scoreObtained; }
    public Double getTotalMarks() { return totalMarks; }
    public Double getPercentage() { return percentage; }
    public Boolean getIsPassed() { return isPassed; }
    public TestStatus getStatus() { return status; }
    public List<UserAnswerDTO> getAnswers() { return answers; }
    public Integer getTimeTakenSeconds() { return timeTakenSeconds; }
    public Integer getCorrectAnswers() { return correctAnswers; }
    public Integer getIncorrectAnswers() { return incorrectAnswers; }
    public Integer getSkippedAnswers() { return skippedAnswers; }

    // Setters
    public void setId(Long id) { this.id = id; }
    public void setUserId(Long userId) { this.userId = userId; }
    public void setUsername(String username) { this.username = username; }
    public void setMockTestId(Long mockTestId) { this.mockTestId = mockTestId; }
    public void setMockTestTitle(String mockTestTitle) { this.mockTestTitle = mockTestTitle; }
    public void setStartTime(LocalDateTime startTime) { this.startTime = startTime; }
    public void setEndTime(LocalDateTime endTime) { this.endTime = endTime; }
    public void setScoreObtained(Double scoreObtained) { this.scoreObtained = scoreObtained; }
    public void setTotalMarks(Double totalMarks) { this.totalMarks = totalMarks; }
    public void setPercentage(Double percentage) { this.percentage = percentage; }
    public void setIsPassed(Boolean isPassed) { this.isPassed = isPassed; }
    public void setStatus(TestStatus status) { this.status = status; }
    public void setAnswers(List<UserAnswerDTO> answers) { this.answers = answers; }
    public void setTimeTakenSeconds(Integer timeTakenSeconds) { this.timeTakenSeconds = timeTakenSeconds; }
    public void setCorrectAnswers(Integer correctAnswers) { this.correctAnswers = correctAnswers; }
    public void setIncorrectAnswers(Integer incorrectAnswers) { this.incorrectAnswers = incorrectAnswers; }
    public void setSkippedAnswers(Integer skippedAnswers) { this.skippedAnswers = skippedAnswers; }

    public void calculateAnswerStats() {
        if (answers == null || answers.isEmpty()) {
            this.correctAnswers = 0;
            this.incorrectAnswers = 0;
            this.skippedAnswers = 0;
            return;
        }

        int correct = 0;
        int incorrect = 0;
        int skipped = 0;

        for (UserAnswerDTO answer : answers) {
            if (answer.getSelectedOptionId() == null) {
                skipped++;
            } else if (Boolean.TRUE.equals(answer.getIsCorrect())) {
                correct++;
            } else {
                incorrect++;
            }
        }

        this.correctAnswers = correct;
        this.incorrectAnswers = incorrect;
        this.skippedAnswers = skipped;
    }

    public static TestAttemptDTO fromEntity(TestAttempt attempt) {
        if (attempt == null) return null;

        TestAttemptDTO dto = new TestAttemptDTO();
        dto.setId(attempt.getId());

        if (attempt.getUser() != null) {
            dto.setUserId(attempt.getUser().getId());
            dto.setUsername(attempt.getUser().getUsername());
        }

        if (attempt.getMockTest() != null) {
            dto.setMockTestId(attempt.getMockTest().getId());
            dto.setMockTestTitle(attempt.getMockTest().getTitle());
        }

        dto.setStartTime(attempt.getStartTime());
        dto.setEndTime(attempt.getEndTime());
        dto.setScoreObtained(attempt.getScoreObtained());
        dto.setTotalMarks(attempt.getTotalMarks());
        dto.setPercentage(attempt.getPercentage());
        dto.setIsPassed(attempt.getIsPassed());
        dto.setStatus(attempt.getStatus());

        if (attempt.getAnswers() != null && !attempt.getAnswers().isEmpty()) {
            List<UserAnswerDTO> answerDTOs = attempt.getAnswers().stream()
                    .map(UserAnswerDTO::fromEntity)
                    .collect(Collectors.toList());
            dto.setAnswers(answerDTOs);
            dto.calculateAnswerStats();
        }

        return dto;
    }
}