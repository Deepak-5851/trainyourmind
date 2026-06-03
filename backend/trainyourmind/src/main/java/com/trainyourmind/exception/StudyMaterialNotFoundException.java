// backend/src/main/java/com/trainyourmind/exception/StudyMaterialNotFoundException.java

package com.trainyourmind.exception;

public class StudyMaterialNotFoundException extends RuntimeException {
    public StudyMaterialNotFoundException(String message) {
        super(message);
    }
}