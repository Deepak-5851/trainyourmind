// backend/src/main/java/com/trainyourmind/exception/VideoNotFoundException.java

package com.trainyourmind.exception;

public class VideoNotFoundException extends RuntimeException {
    public VideoNotFoundException(String message) {
        super(message);
    }
}