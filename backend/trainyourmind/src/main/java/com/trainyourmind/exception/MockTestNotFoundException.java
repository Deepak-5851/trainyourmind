// backend/src/main/java/com/trainyourmind/exception/MockTestNotFoundException.java
package com.trainyourmind.exception;

public class MockTestNotFoundException extends RuntimeException {
    public MockTestNotFoundException(String message) {
        super(message);
    }
}