// backend/src/main/java/com/trainyourmind/controller/ProgressController.java
package com.trainyourmind.controller;

import com.trainyourmind.dto.ProgressDTO;
import com.trainyourmind.dto.ProgressSummaryDTO;
import com.trainyourmind.dto.ErrorResponse;
import com.trainyourmind.service.ProgressService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/progress")
@CrossOrigin(origins = "http://localhost:3000")
public class ProgressController {

    private final ProgressService progressService;

    public ProgressController(ProgressService progressService) {
        this.progressService = progressService;
    }

    @GetMapping("/user/{userId}")
    public ResponseEntity<?> getUserProgress(@PathVariable Long userId) {
        try {
            return ResponseEntity.ok(progressService.getUserProgress(userId));
        } catch (Exception e) {
            return ResponseEntity
                    .status(HttpStatus.NOT_FOUND)
                    .body(new ErrorResponse(HttpStatus.NOT_FOUND.value(), e.getMessage()));
        }
    }

    // Add this method to your existing ProgressController.java

    @GetMapping("/summary/{userId}")
    public ResponseEntity<?> getProgressSummary(@PathVariable Long userId) {
        try {
            ProgressSummaryDTO summary = progressService.getUserProgressSummary(userId);
            return ResponseEntity.ok(summary);
        } catch (Exception e) {
            return ResponseEntity
                    .status(HttpStatus.NOT_FOUND)
                    .body(new ErrorResponse(HttpStatus.NOT_FOUND.value(), e.getMessage()));
        }
    }

    @GetMapping("/recent/{userId}")
    public ResponseEntity<?> getRecentActivity(
            @PathVariable Long userId,
            @RequestParam(defaultValue = "10") int limit) {
        try {
            return ResponseEntity.ok(progressService.getUserRecentActivity(userId, limit));
        } catch (Exception e) {
            return ResponseEntity
                    .status(HttpStatus.NOT_FOUND)
                    .body(new ErrorResponse(HttpStatus.NOT_FOUND.value(), e.getMessage()));
        }
    }

    @GetMapping("/in-progress/{userId}")
    public ResponseEntity<?> getInProgressItems(@PathVariable Long userId) {
        try {
            return ResponseEntity.ok(progressService.getInProgressItems(userId));
        } catch (Exception e) {
            return ResponseEntity
                    .status(HttpStatus.NOT_FOUND)
                    .body(new ErrorResponse(HttpStatus.NOT_FOUND.value(), e.getMessage()));
        }
    }

    @GetMapping("/study-material/{userId}/{materialId}")
    public ResponseEntity<?> getStudyMaterialProgress(
            @PathVariable Long userId,
            @PathVariable Long materialId) {
        try {
            return ResponseEntity.ok(progressService.getStudyMaterialProgress(userId, materialId));
        } catch (Exception e) {
            return ResponseEntity
                    .status(HttpStatus.NOT_FOUND)
                    .body(new ErrorResponse(HttpStatus.NOT_FOUND.value(), e.getMessage()));
        }
    }

    @GetMapping("/video/{userId}/{videoId}")
    public ResponseEntity<?> getVideoProgress(
            @PathVariable Long userId,
            @PathVariable Long videoId) {
        try {
            return ResponseEntity.ok(progressService.getVideoProgress(userId, videoId));
        } catch (Exception e) {
            return ResponseEntity
                    .status(HttpStatus.NOT_FOUND)
                    .body(new ErrorResponse(HttpStatus.NOT_FOUND.value(), e.getMessage()));
        }
    }

    @PostMapping("/study-material")
    public ResponseEntity<?> updateStudyMaterialProgress(
            @RequestParam Long userId,
            @RequestParam Long materialId,
            @RequestParam Integer progress) {
        try {
            ProgressDTO updated = progressService.updateStudyMaterialProgress(userId, materialId, progress);
            return ResponseEntity.ok(updated);
        } catch (Exception e) {
            return ResponseEntity
                    .status(HttpStatus.BAD_REQUEST)
                    .body(new ErrorResponse(HttpStatus.BAD_REQUEST.value(), e.getMessage()));
        }
    }

    @PostMapping("/video")
    public ResponseEntity<?> updateVideoProgress(
            @RequestParam Long userId,
            @RequestParam Long videoId,
            @RequestParam Integer progress) {
        try {
            ProgressDTO updated = progressService.updateVideoProgress(userId, videoId, progress);
            return ResponseEntity.ok(updated);
        } catch (Exception e) {
            return ResponseEntity
                    .status(HttpStatus.BAD_REQUEST)
                    .body(new ErrorResponse(HttpStatus.BAD_REQUEST.value(), e.getMessage()));
        }
    }

    @PostMapping("/study-material/{userId}/{materialId}/complete")
    public ResponseEntity<?> markStudyMaterialAsCompleted(
            @PathVariable Long userId,
            @PathVariable Long materialId) {
        try {
            ProgressDTO updated = progressService.markStudyMaterialAsCompleted(userId, materialId);
            return ResponseEntity.ok(updated);
        } catch (Exception e) {
            return ResponseEntity
                    .status(HttpStatus.BAD_REQUEST)
                    .body(new ErrorResponse(HttpStatus.BAD_REQUEST.value(), e.getMessage()));
        }
    }

    @PostMapping("/video/{userId}/{videoId}/complete")
    public ResponseEntity<?> markVideoAsWatched(
            @PathVariable Long userId,
            @PathVariable Long videoId) {
        try {
            ProgressDTO updated = progressService.markVideoAsWatched(userId, videoId);
            return ResponseEntity.ok(updated);
        } catch (Exception e) {
            return ResponseEntity
                    .status(HttpStatus.BAD_REQUEST)
                    .body(new ErrorResponse(HttpStatus.BAD_REQUEST.value(), e.getMessage()));
        }
    }

    @GetMapping("/overall/{userId}")
    public ResponseEntity<?> getOverallProgressPercentage(@PathVariable Long userId) {
        try {
            Double progress = progressService.getOverallProgressPercentage(userId);
            return ResponseEntity.ok(progress);
        } catch (Exception e) {
            return ResponseEntity
                    .status(HttpStatus.NOT_FOUND)
                    .body(new ErrorResponse(HttpStatus.NOT_FOUND.value(), e.getMessage()));
        }
    }

    @GetMapping("/streak/{userId}")
    public ResponseEntity<?> getCurrentStreak(@PathVariable Long userId) {
        try {
            Integer streak = progressService.getCurrentStreak(userId);
            return ResponseEntity.ok(streak);
        } catch (Exception e) {
            return ResponseEntity
                    .status(HttpStatus.NOT_FOUND)
                    .body(new ErrorResponse(HttpStatus.NOT_FOUND.value(), e.getMessage()));
        }
    }

    @GetMapping("/categories/{userId}")
    public ResponseEntity<?> getCategoryWiseProgress(@PathVariable Long userId) {
        try {
            return ResponseEntity.ok(progressService.getCategoryWiseProgress(userId));
        } catch (Exception e) {
            return ResponseEntity
                    .status(HttpStatus.NOT_FOUND)
                    .body(new ErrorResponse(HttpStatus.NOT_FOUND.value(), e.getMessage()));
        }
    }

    @GetMapping("/weekly/{userId}")
    public ResponseEntity<?> getWeeklyActivity(@PathVariable Long userId) {
        try {
            return ResponseEntity.ok(progressService.getWeeklyActivity(userId));
        } catch (Exception e) {
            return ResponseEntity
                    .status(HttpStatus.NOT_FOUND)
                    .body(new ErrorResponse(HttpStatus.NOT_FOUND.value(), e.getMessage()));
        }
    }

    @DeleteMapping("/user/{userId}")
    public ResponseEntity<?> deleteUserProgress(@PathVariable Long userId) {
        try {
            progressService.deleteUserProgress(userId);
            return ResponseEntity.ok("User progress deleted successfully");
        } catch (Exception e) {
            return ResponseEntity
                    .status(HttpStatus.NOT_FOUND)
                    .body(new ErrorResponse(HttpStatus.NOT_FOUND.value(), e.getMessage()));
        }
    }
}