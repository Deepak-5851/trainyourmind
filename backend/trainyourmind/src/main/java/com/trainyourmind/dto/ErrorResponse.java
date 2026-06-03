// backend/src/main/java/com/trainyourmind/dto/ErrorResponse.java
package com.trainyourmind.dto;

import com.fasterxml.jackson.annotation.JsonInclude;
import java.time.LocalDateTime;
import java.util.Map;

@JsonInclude(JsonInclude.Include.NON_NULL)
public class ErrorResponse {
    private int status;
    private String message;
    private String error;
    private String path;
    private LocalDateTime timestamp;
    private Map<String, String> validationErrors;

    // Constructors
    public ErrorResponse() {
        this.timestamp = LocalDateTime.now();
    }

    public ErrorResponse(String message) {
        this();
        this.message = message;
        this.status = 500;
        this.error = "Internal Server Error";
    }

    public ErrorResponse(int status, String message) {
        this();
        this.status = status;
        this.message = message;
        this.error = getDefaultErrorForStatus(status);
    }

    public ErrorResponse(int status, String error, String message) {
        this();
        this.status = status;
        this.error = error;
        this.message = message;
    }

    public ErrorResponse(int status, String error, String message, String path) {
        this();
        this.status = status;
        this.error = error;
        this.message = message;
        this.path = path;
    }

    // Getters and Setters
    public int getStatus() {
        return status;
    }

    public void setStatus(int status) {
        this.status = status;
        this.error = getDefaultErrorForStatus(status);
    }

    public String getMessage() {
        return message;
    }

    public void setMessage(String message) {
        this.message = message;
    }

    public String getError() {
        return error;
    }

    public void setError(String error) {
        this.error = error;
    }

    public String getPath() {
        return path;
    }

    public void setPath(String path) {
        this.path = path;
    }

    public LocalDateTime getTimestamp() {
        return timestamp;
    }

    public void setTimestamp(LocalDateTime timestamp) {
        this.timestamp = timestamp;
    }

    public Map<String, String> getValidationErrors() {
        return validationErrors;
    }

    public void setValidationErrors(Map<String, String> validationErrors) {
        this.validationErrors = validationErrors;
    }

    // Helper method to add validation errors
    public void addValidationError(String field, String errorMessage) {
        if (validationErrors == null) {
            validationErrors = new java.util.HashMap<>();
        }
        validationErrors.put(field, errorMessage);
    }

    // Private helper to get default error message for HTTP status
    private String getDefaultErrorForStatus(int status) {
        switch (status) {
            case 400:
                return "Bad Request";
            case 401:
                return "Unauthorized";
            case 403:
                return "Forbidden";
            case 404:
                return "Not Found";
            case 409:
                return "Conflict";
            case 422:
                return "Unprocessable Entity";
            case 500:
                return "Internal Server Error";
            case 502:
                return "Bad Gateway";
            case 503:
                return "Service Unavailable";
            default:
                return "Error";
        }
    }

    // Builder pattern for fluent creation
    public static class Builder {
        private int status;
        private String message;
        private String error;
        private String path;
        private Map<String, String> validationErrors;

        public Builder status(int status) {
            this.status = status;
            return this;
        }

        public Builder message(String message) {
            this.message = message;
            return this;
        }

        public Builder error(String error) {
            this.error = error;
            return this;
        }

        public Builder path(String path) {
            this.path = path;
            return this;
        }

        public Builder validationErrors(Map<String, String> validationErrors) {
            this.validationErrors = validationErrors;
            return this;
        }

        public Builder addValidationError(String field, String errorMessage) {
            if (this.validationErrors == null) {
                this.validationErrors = new java.util.HashMap<>();
            }
            this.validationErrors.put(field, errorMessage);
            return this;
        }

        public ErrorResponse build() {
            ErrorResponse response = new ErrorResponse();
            response.setStatus(this.status);
            response.setMessage(this.message);
            response.setError(this.error != null ? this.error : response.getDefaultErrorForStatus(this.status));
            response.setPath(this.path);
            response.setValidationErrors(this.validationErrors);
            return response;
        }
    }

    public static Builder builder() {
        return new Builder();
    }

    @Override
    public String toString() {
        return String.format(
                "ErrorResponse{status=%d, error='%s', message='%s', path='%s', timestamp=%s, validationErrors=%s}",
                status, error, message, path, timestamp, validationErrors
        );
    }
}