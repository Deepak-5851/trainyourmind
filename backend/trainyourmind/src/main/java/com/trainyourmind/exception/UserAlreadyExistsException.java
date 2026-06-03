// backend/src/main/java/com/trainyourmind/exception/UserAlreadyExistsException.java

package com.trainyourmind.exception;

public class UserAlreadyExistsException extends RuntimeException {
    public UserAlreadyExistsException(String message) {
        super(message);
    }
}