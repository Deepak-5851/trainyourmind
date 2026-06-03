// backend/src/main/java/com/trainyourmind/dto/MockTestQuestionDTO.java
package com.trainyourmind.dto;

import java.util.List;

public class MockTestQuestionDTO {

    private Long mockTestId;
    private List<Long> questionIds;
    private List<QuestionDTO> questions;
    private Integer questionOrder;

    // Default Constructor
    public MockTestQuestionDTO() {}

    // Parameterized Constructor
    public MockTestQuestionDTO(Long mockTestId, List<Long> questionIds, List<QuestionDTO> questions, Integer questionOrder) {
        this.mockTestId = mockTestId;
        this.questionIds = questionIds;
        this.questions = questions;
        this.questionOrder = questionOrder;
    }

    // Getters
    public Long getMockTestId() {
        return mockTestId;
    }

    public List<Long> getQuestionIds() {
        return questionIds;
    }

    public List<QuestionDTO> getQuestions() {
        return questions;
    }

    public Integer getQuestionOrder() {
        return questionOrder;
    }

    // Setters
    public void setMockTestId(Long mockTestId) {
        this.mockTestId = mockTestId;
    }

    public void setQuestionIds(List<Long> questionIds) {
        this.questionIds = questionIds;
    }

    public void setQuestions(List<QuestionDTO> questions) {
        this.questions = questions;
    }

    public void setQuestionOrder(Integer questionOrder) {
        this.questionOrder = questionOrder;
    }

    // Builder Pattern for easy object creation
    public static class Builder {
        private Long mockTestId;
        private List<Long> questionIds;
        private List<QuestionDTO> questions;
        private Integer questionOrder;

        public Builder mockTestId(Long mockTestId) {
            this.mockTestId = mockTestId;
            return this;
        }

        public Builder questionIds(List<Long> questionIds) {
            this.questionIds = questionIds;
            return this;
        }

        public Builder questions(List<QuestionDTO> questions) {
            this.questions = questions;
            return this;
        }

        public Builder questionOrder(Integer questionOrder) {
            this.questionOrder = questionOrder;
            return this;
        }

        public MockTestQuestionDTO build() {
            return new MockTestQuestionDTO(mockTestId, questionIds, questions, questionOrder);
        }
    }

    public static Builder builder() {
        return new Builder();
    }

    @Override
    public String toString() {
        return "MockTestQuestionDTO{" +
                "mockTestId=" + mockTestId +
                ", questionIds=" + questionIds +
                ", questions=" + questions +
                ", questionOrder=" + questionOrder +
                '}';
    }
}