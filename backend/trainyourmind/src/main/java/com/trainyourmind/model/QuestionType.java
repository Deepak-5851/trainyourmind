package com.trainyourmind.model;

public enum QuestionType {
    MCQ_SINGLE("Single Correct Answer"),
    MCQ_MULTIPLE("Multiple Correct Answers"),
    TRUE_FALSE("True/False");

    private final String displayName;

    QuestionType(String displayName) {
        this.displayName = displayName;
    }

    public String getDisplayName() {
        return displayName;
    }
}