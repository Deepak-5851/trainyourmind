// backend/src/main/java/com/trainyourmind/model/MockTestQuestion.java
package com.trainyourmind.model;

import jakarta.persistence.*;

@Entity
@Table(name = "mock_test_questions")
public class MockTestQuestion {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "mock_test_id", nullable = false)
    private MockTest mockTest;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "question_id", nullable = false)
    private Question question;

    @Column(name = "question_order", nullable = false)
    private Integer questionOrder;

    // Constructors
    public MockTestQuestion() {}

    public MockTestQuestion(Long id, MockTest mockTest, Question question, Integer questionOrder) {
        this.id = id;
        this.mockTest = mockTest;
        this.question = question;
        this.questionOrder = questionOrder;
    }

    // Getters
    public Long getId() { return id; }
    public MockTest getMockTest() { return mockTest; }
    public Question getQuestion() { return question; }
    public Integer getQuestionOrder() { return questionOrder; }

    // Setters
    public void setId(Long id) { this.id = id; }
    public void setMockTest(MockTest mockTest) { this.mockTest = mockTest; }
    public void setQuestion(Question question) { this.question = question; }
    public void setQuestionOrder(Integer questionOrder) { this.questionOrder = questionOrder; }
}