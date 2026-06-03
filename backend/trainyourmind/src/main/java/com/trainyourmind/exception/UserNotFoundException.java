// backend/src/main/java/com/trainyourmind/exception/UserNotFoundException.java

package com.trainyourmind.exception;

public class UserNotFoundException extends RuntimeException {
    public UserNotFoundException(String message) {
        super(message);
    }
}