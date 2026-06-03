// backend/src/main/java/com/trainyourmind/model/UserAnswer.java
package com.trainyourmind.model;

import jakarta.persistence.*;

@Entity
@Table(name = "user_answers")
public class UserAnswer {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "test_attempt_id", nullable = false)
    private TestAttempt testAttempt;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "question_id", nullable = false)
    private Question question;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "selected_option_id")
    private QuestionOption selectedOption;

    @Column(name = "is_correct")
    private Boolean isCorrect = false;

    @Column(name = "marks_obtained")
    private Double marksObtained = 0.0;

    @Column(name = "time_taken_seconds")
    private Integer timeTakenSeconds;

    // Constructors
    public UserAnswer() {}

    public UserAnswer(Long id, TestAttempt testAttempt, Question question, QuestionOption selectedOption,
                      Boolean isCorrect, Double marksObtained, Integer timeTakenSeconds) {
        this.id = id;
        this.testAttempt = testAttempt;
        this.question = question;
        this.selectedOption = selectedOption;
        this.isCorrect = isCorrect;
        this.marksObtained = marksObtained;
        this.timeTakenSeconds = timeTakenSeconds;
    }

    // Getters
    public Long getId() { return id; }
    public TestAttempt getTestAttempt() { return testAttempt; }
    public Question getQuestion() { return question; }
    public QuestionOption getSelectedOption() { return selectedOption; }
    public Boolean getIsCorrect() { return isCorrect; }
    public Double getMarksObtained() { return marksObtained; }
    public Integer getTimeTakenSeconds() { return timeTakenSeconds; }

    // Setters
    public void setId(Long id) { this.id = id; }
    public void setTestAttempt(TestAttempt testAttempt) { this.testAttempt = testAttempt; }
    public void setQuestion(Question question) { this.question = question; }
    public void setSelectedOption(QuestionOption selectedOption) { this.selectedOption = selectedOption; }
    public void setIsCorrect(Boolean isCorrect) { this.isCorrect = isCorrect; }
    public void setMarksObtained(Double marksObtained) { this.marksObtained = marksObtained; }
    public void setTimeTakenSeconds(Integer timeTakenSeconds) { this.timeTakenSeconds = timeTakenSeconds; }
}