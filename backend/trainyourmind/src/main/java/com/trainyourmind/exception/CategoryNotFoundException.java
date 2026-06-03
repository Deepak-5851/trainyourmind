// backend/src/main/java/com/trainyourmind/exception/CategoryNotFoundException.java

package com.trainyourmind.exception;

public class CategoryNotFoundException extends RuntimeException {
    public CategoryNotFoundException(String message) {
        super(message);
    }
}