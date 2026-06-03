// backend/src/main/java/com/trainyourmind/controller/MockTestController.java
package com.trainyourmind.controller;

import com.trainyourmind.dto.MockTestDTO;
import com.trainyourmind.dto.TestAttemptDTO;
import com.trainyourmind.dto.UserAnswerDTO;
import com.trainyourmind.dto.ErrorResponse;
import com.trainyourmind.service.MockTestService;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/mock-tests")
@CrossOrigin(origins = "http://localhost:3000")
public class MockTestController {

    private final MockTestService mockTestService;

    public MockTestController(MockTestService mockTestService) {
        this.mockTestService = mockTestService;
    }

    // ==================== GET ENDPOINTS ====================

    @GetMapping
    public ResponseEntity<Page<MockTestDTO>> getAllMockTests(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size,
            @RequestParam(defaultValue = "id") String sortBy,
            @RequestParam(defaultValue = "asc") String sortDirection) {

        Sort sort = sortDirection.equalsIgnoreCase("desc")
                ? Sort.by(sortBy).descending()
                : Sort.by(sortBy).ascending();
        Pageable pageable = PageRequest.of(page, size, sort);
        Page<MockTestDTO> tests = mockTestService.getAllMockTests(pageable);
        return ResponseEntity.ok(tests);
    }

    @GetMapping("/active")
    public ResponseEntity<Page<MockTestDTO>> getActiveMockTests(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {

        Pageable pageable = PageRequest.of(page, size);
        Page<MockTestDTO> tests = mockTestService.getActiveMockTests(pageable);
        return ResponseEntity.ok(tests);
    }

    @GetMapping("/{id}")
    public ResponseEntity<?> getMockTestById(@PathVariable Long id) {
        try {
            MockTestDTO test = mockTestService.getMockTestById(id);
            return ResponseEntity.ok(test);
        } catch (Exception e) {
            return ResponseEntity
                    .status(HttpStatus.NOT_FOUND)
                    .body(new ErrorResponse(HttpStatus.NOT_FOUND.value(), e.getMessage()));
        }
    }

    @GetMapping("/{id}/questions")
    public ResponseEntity<?> getMockTestWithQuestions(@PathVariable Long id) {
        try {
            MockTestDTO test = mockTestService.getMockTestWithQuestions(id);
            return ResponseEntity.ok(test);
        } catch (Exception e) {
            return ResponseEntity
                    .status(HttpStatus.NOT_FOUND)
                    .body(new ErrorResponse(HttpStatus.NOT_FOUND.value(), e.getMessage()));
        }
    }

    @GetMapping("/category/{categoryId}")
    public ResponseEntity<Page<MockTestDTO>> getMockTestsByCategory(
            @PathVariable Long categoryId,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {

        Pageable pageable = PageRequest.of(page, size);
        Page<MockTestDTO> tests = mockTestService.getMockTestsByCategory(categoryId, pageable);
        return ResponseEntity.ok(tests);
    }

    @GetMapping("/difficulty/{difficulty}")
    public ResponseEntity<Page<MockTestDTO>> getMockTestsByDifficulty(
            @PathVariable String difficulty,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {

        Pageable pageable = PageRequest.of(page, size);
        Page<MockTestDTO> tests = mockTestService.getMockTestsByDifficulty(difficulty, pageable);
        return ResponseEntity.ok(tests);
    }

    @GetMapping("/popular")
    public ResponseEntity<Page<MockTestDTO>> getPopularMockTests(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {

        Pageable pageable = PageRequest.of(page, size);
        Page<MockTestDTO> tests = mockTestService.getPopularMockTests(pageable);
        return ResponseEntity.ok(tests);
    }

    @GetMapping("/search")
    public ResponseEntity<Page<MockTestDTO>> searchMockTests(
            @RequestParam String keyword,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {

        Pageable pageable = PageRequest.of(page, size);
        Page<MockTestDTO> tests = mockTestService.searchMockTests(keyword, pageable);
        return ResponseEntity.ok(tests);
    }

    // ==================== ADMIN ENDPOINTS ====================

    @PostMapping
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> createMockTest(@RequestBody MockTestDTO mockTestDTO) {
        try {
            MockTestDTO created = mockTestService.createMockTest(mockTestDTO);
            return ResponseEntity.status(HttpStatus.CREATED).body(created);
        } catch (Exception e) {
            return ResponseEntity
                    .status(HttpStatus.BAD_REQUEST)
                    .body(new ErrorResponse(HttpStatus.BAD_REQUEST.value(), e.getMessage()));
        }
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> updateMockTest(@PathVariable Long id, @RequestBody MockTestDTO mockTestDTO) {
        try {
            MockTestDTO updated = mockTestService.updateMockTest(id, mockTestDTO);
            return ResponseEntity.ok(updated);
        } catch (Exception e) {
            return ResponseEntity
                    .status(HttpStatus.NOT_FOUND)
                    .body(new ErrorResponse(HttpStatus.NOT_FOUND.value(), e.getMessage()));
        }
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> deleteMockTest(@PathVariable Long id) {
        try {
            mockTestService.deleteMockTest(id);
            return ResponseEntity.ok("Mock test deleted successfully");
        } catch (Exception e) {
            return ResponseEntity
                    .status(HttpStatus.NOT_FOUND)
                    .body(new ErrorResponse(HttpStatus.NOT_FOUND.value(), e.getMessage()));
        }
    }

    @PatchMapping("/{id}/toggle-status")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> toggleMockTestStatus(@PathVariable Long id) {
        try {
            MockTestDTO test = mockTestService.toggleMockTestStatus(id);
            return ResponseEntity.ok(test);
        } catch (Exception e) {
            return ResponseEntity
                    .status(HttpStatus.NOT_FOUND)
                    .body(new ErrorResponse(HttpStatus.NOT_FOUND.value(), e.getMessage()));
        }
    }

    // ==================== TEST ATTEMPT ENDPOINTS ====================

    @PostMapping("/{testId}/start")
    public ResponseEntity<?> startTest(@PathVariable Long testId, @RequestParam Long userId) {
        try {
            TestAttemptDTO attempt = mockTestService.startTest(userId, testId);
            return ResponseEntity.ok(attempt);
        } catch (Exception e) {
            return ResponseEntity
                    .status(HttpStatus.BAD_REQUEST)
                    .body(new ErrorResponse(HttpStatus.BAD_REQUEST.value(), e.getMessage()));
        }
    }

    @PostMapping("/attempts/{attemptId}/submit")
    public ResponseEntity<?> submitAnswer(@PathVariable Long attemptId, @RequestBody UserAnswerDTO answerDTO) {
        try {
            TestAttemptDTO attempt = mockTestService.submitAnswer(attemptId, answerDTO);
            return ResponseEntity.ok(attempt);
        } catch (Exception e) {
            return ResponseEntity
                    .status(HttpStatus.BAD_REQUEST)
                    .body(new ErrorResponse(HttpStatus.BAD_REQUEST.value(), e.getMessage()));
        }
    }

    @PostMapping("/attempts/{attemptId}/complete")
    public ResponseEntity<?> completeTest(@PathVariable Long attemptId) {
        try {
            TestAttemptDTO attempt = mockTestService.completeTest(attemptId);
            return ResponseEntity.ok(attempt);
        } catch (Exception e) {
            return ResponseEntity
                    .status(HttpStatus.BAD_REQUEST)
                    .body(new ErrorResponse(HttpStatus.BAD_REQUEST.value(), e.getMessage()));
        }
    }

    @GetMapping("/attempts/{attemptId}")
    public ResponseEntity<?> getTestAttemptDetails(@PathVariable Long attemptId) {
        try {
            TestAttemptDTO attempt = mockTestService.getTestAttemptDetails(attemptId);
            return ResponseEntity.ok(attempt);
        } catch (Exception e) {
            return ResponseEntity
                    .status(HttpStatus.NOT_FOUND)
                    .body(new ErrorResponse(HttpStatus.NOT_FOUND.value(), e.getMessage()));
        }
    }

    @GetMapping("/user/{userId}/attempts")
    public ResponseEntity<?> getUserTestHistory(@PathVariable Long userId) {
        try {
            return ResponseEntity.ok(mockTestService.getUserTestHistory(userId));
        } catch (Exception e) {
            return ResponseEntity
                    .status(HttpStatus.NOT_FOUND)
                    .body(new ErrorResponse(HttpStatus.NOT_FOUND.value(), e.getMessage()));
        }
    }

    // ==================== STATISTICS ENDPOINTS ====================

    @GetMapping("/{testId}/statistics")
    public ResponseEntity<?> getTestStatistics(@PathVariable Long testId) {
        try {
            Double avgScore = mockTestService.getAverageScoreForTest(testId);
            Long attemptCount = mockTestService.getTestAttemptCount(testId);
            Double passingRate = mockTestService.getPassingRate(testId);

            return ResponseEntity.ok(new TestStatistics(avgScore, attemptCount, passingRate));
        } catch (Exception e) {
            return ResponseEntity
                    .status(HttpStatus.NOT_FOUND)
                    .body(new ErrorResponse(HttpStatus.NOT_FOUND.value(), e.getMessage()));
        }
    }

    @GetMapping("/{testId}/leaderboard")
    public ResponseEntity<?> getLeaderboard(@PathVariable Long testId, @RequestParam(defaultValue = "10") int limit) {
        try {
            return ResponseEntity.ok(mockTestService.getTopScorers(testId, limit));
        } catch (Exception e) {
            return ResponseEntity
                    .status(HttpStatus.NOT_FOUND)
                    .body(new ErrorResponse(HttpStatus.NOT_FOUND.value(), e.getMessage()));
        }
    }

    // Inner class for test statistics
    static class TestStatistics {
        private Double averageScore;
        private Long attemptCount;
        private Double passingRate;

        public TestStatistics(Double averageScore, Long attemptCount, Double passingRate) {
            this.averageScore = averageScore;
            this.attemptCount = attemptCount;
            this.passingRate = passingRate;
        }

        public Double getAverageScore() { return averageScore; }
        public Long getAttemptCount() { return attemptCount; }
        public Double getPassingRate() { return passingRate; }
    }
}