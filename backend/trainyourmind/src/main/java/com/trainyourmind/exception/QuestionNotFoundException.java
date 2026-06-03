// backend/src/main/java/com/trainyourmind/exception/QuestionNotFoundException.java

package com.trainyourmind.exception;

public class QuestionNotFoundException extends RuntimeException {
    public QuestionNotFoundException(String message) {
        super(message);
    }
}