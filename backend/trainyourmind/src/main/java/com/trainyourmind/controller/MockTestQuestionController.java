// backend/src/main/java/com/trainyourmind/controller/MockTestQuestionController.java
package com.trainyourmind.controller;

import com.trainyourmind.dto.ErrorResponse;
import com.trainyourmind.dto.MockTestQuestionDTO;
import com.trainyourmind.dto.MockTestDTO;
import com.trainyourmind.service.MockTestService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/mock-tests")
@CrossOrigin(origins = "http://localhost:3000")
public class MockTestQuestionController {

    private final MockTestService mockTestService;

    public MockTestQuestionController(MockTestService mockTestService) {
        this.mockTestService = mockTestService;
    }

    // Add questions to an existing mock test
    @PostMapping("/{mockTestId}/questions")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> addQuestionsToMockTest(
            @PathVariable Long mockTestId,
            @RequestBody MockTestQuestionDTO questionDTO) {
        try {
            MockTestDTO updatedTest = mockTestService.addQuestionsToMockTest(mockTestId, questionDTO.getQuestionIds());
            return ResponseEntity.ok(updatedTest);
        } catch (Exception e) {
            return ResponseEntity
                    .status(HttpStatus.BAD_REQUEST)
                    .body(new ErrorResponse(HttpStatus.BAD_REQUEST.value(), e.getMessage()));
        }
    }

    // Remove question from mock test
    @DeleteMapping("/{mockTestId}/questions/{questionId}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> removeQuestionFromMockTest(
            @PathVariable Long mockTestId,
            @PathVariable Long questionId) {
        try {
            mockTestService.removeQuestionFromMockTest(mockTestId, questionId);
            return ResponseEntity.ok("Question removed from mock test successfully");
        } catch (Exception e) {
            return ResponseEntity
                    .status(HttpStatus.NOT_FOUND)
                    .body(new ErrorResponse(HttpStatus.NOT_FOUND.value(), e.getMessage()));
        }
    }
}