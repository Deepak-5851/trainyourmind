// backend/src/main/java/com/trainyourmind/model/TestAttempt.java
package com.trainyourmind.model;

import jakarta.persistence.*;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "test_attempts")
public class TestAttempt {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "mock_test_id", nullable = false)
    private MockTest mockTest;

    @Column(name = "start_time")
    private LocalDateTime startTime;

    @Column(name = "end_time")
    private LocalDateTime endTime;

    @Column(name = "score_obtained")
    private Double scoreObtained = 0.0;

    @Column(name = "total_marks")
    private Double totalMarks;

    private Double percentage;

    @Column(name = "is_passed")
    private Boolean isPassed = false;

    @Enumerated(EnumType.STRING)
    private TestStatus status = TestStatus.IN_PROGRESS;

    @OneToMany(mappedBy = "testAttempt", cascade = CascadeType.ALL, fetch = FetchType.LAZY)
    private List<UserAnswer> answers = new ArrayList<>();

    // Constructors
    public TestAttempt() {}

    public TestAttempt(Long id, User user, MockTest mockTest, LocalDateTime startTime, LocalDateTime endTime,
                       Double scoreObtained, Double totalMarks, Double percentage, Boolean isPassed,
                       TestStatus status, List<UserAnswer> answers) {
        this.id = id;
        this.user = user;
        this.mockTest = mockTest;
        this.startTime = startTime;
        this.endTime = endTime;
        this.scoreObtained = scoreObtained;
        this.totalMarks = totalMarks;
        this.percentage = percentage;
        this.isPassed = isPassed;
        this.status = status;
        this.answers = answers;
    }

    // Getters
    public Long getId() { return id; }
    public User getUser() { return user; }
    public MockTest getMockTest() { return mockTest; }
    public LocalDateTime getStartTime() { return startTime; }
    public LocalDateTime getEndTime() { return endTime; }
    public Double getScoreObtained() { return scoreObtained; }
    public Double getTotalMarks() { return totalMarks; }
    public Double getPercentage() { return percentage; }
    public Boolean getIsPassed() { return isPassed; }
    public TestStatus getStatus() { return status; }
    public List<UserAnswer> getAnswers() { return answers; }

    // Setters
    public void setId(Long id) { this.id = id; }
    public void setUser(User user) { this.user = user; }
    public void setMockTest(MockTest mockTest) { this.mockTest = mockTest; }
    public void setStartTime(LocalDateTime startTime) { this.startTime = startTime; }
    public void setEndTime(LocalDateTime endTime) { this.endTime = endTime; }
    public void setScoreObtained(Double scoreObtained) { this.scoreObtained = scoreObtained; }
    public void setTotalMarks(Double totalMarks) { this.totalMarks = totalMarks; }
    public void setPercentage(Double percentage) { this.percentage = percentage; }
    public void setIsPassed(Boolean isPassed) { this.isPassed = isPassed; }
    public void setStatus(TestStatus status) { this.status = status; }
    public void setAnswers(List<UserAnswer> answers) { this.answers = answers; }

    @PrePersist
    protected void onCreate() {
        startTime = LocalDateTime.now();
    }

    public void calculatePercentage() {
        if (totalMarks != null && totalMarks > 0 && scoreObtained != null) {
            this.percentage = (scoreObtained / totalMarks) * 100;
            this.isPassed = this.percentage >= mockTest.getPassingPercentage();
        }
    }
}