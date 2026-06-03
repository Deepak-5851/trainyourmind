// backend/src/main/java/com/trainyourmind/service/ProgressService.java
package com.trainyourmind.service;

import com.trainyourmind.dto.ProgressDTO;
import com.trainyourmind.dto.ProgressSummaryDTO;
import com.trainyourmind.exception.UserNotFoundException;
import com.trainyourmind.model.StudyMaterial;
import com.trainyourmind.model.TestAttempt;
import com.trainyourmind.model.User;
import com.trainyourmind.model.UserProgress;
import com.trainyourmind.model.Video;
import com.trainyourmind.repository.*;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.time.DayOfWeek;
import java.time.temporal.TemporalAdjusters;
import java.util.*;
import java.util.stream.Collectors;

@Service
public class ProgressService {

    private final UserProgressRepository progressRepository;
    private final UserRepository userRepository;
    private final StudyMaterialRepository studyMaterialRepository;
    private final VideoRepository videoRepository;
    private final TestAttemptRepository testAttemptRepository;

    // Constructor
    public ProgressService(
            UserProgressRepository progressRepository,
            UserRepository userRepository,
            StudyMaterialRepository studyMaterialRepository,
            VideoRepository videoRepository,
            TestAttemptRepository testAttemptRepository) {
        this.progressRepository = progressRepository;
        this.userRepository = userRepository;
        this.studyMaterialRepository = studyMaterialRepository;
        this.videoRepository = videoRepository;
        this.testAttemptRepository = testAttemptRepository;
    }

    @Transactional
    public ProgressDTO updateStudyMaterialProgress(Long userId, Long materialId, Integer progressPercentage) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new UserNotFoundException("User not found with id: " + userId));

        StudyMaterial material = studyMaterialRepository.findById(materialId)
                .orElseThrow(() -> new RuntimeException("Study material not found with id: " + materialId));

        if (progressPercentage < 0 || progressPercentage > 100) {
            throw new IllegalArgumentException("Progress percentage must be between 0 and 100");
        }

        UserProgress progress = progressRepository
                .findByUserIdAndStudyMaterialId(userId, materialId)
                .orElse(new UserProgress());

        progress.setUser(user);
        progress.setStudyMaterial(material);
        progress.setProgressPercentage(progressPercentage);
        progress.setLastAccessed(LocalDateTime.now());

        if (progress.getTimeSpentMinutes() == null) {
            progress.setTimeSpentMinutes(0);
        }

        if (progressPercentage >= 100) {
            progress.setIsCompleted(true);
            progress.setCompletedAt(LocalDateTime.now());
        } else {
            progress.setIsCompleted(false);
            progress.setCompletedAt(null);
        }

        UserProgress savedProgress = progressRepository.save(progress);
        return ProgressDTO.fromEntity(savedProgress);
    }

    @Transactional
    public ProgressDTO updateVideoProgress(Long userId, Long videoId, Integer watchPercentage) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new UserNotFoundException("User not found with id: " + userId));

        Video video = videoRepository.findById(videoId)
                .orElseThrow(() -> new RuntimeException("Video not found with id: " + videoId));

        if (watchPercentage < 0 || watchPercentage > 100) {
            throw new IllegalArgumentException("Watch percentage must be between 0 and 100");
        }

        UserProgress progress = progressRepository
                .findByUserIdAndVideoId(userId, videoId)
                .orElse(new UserProgress());

        progress.setUser(user);
        progress.setVideo(video);
        progress.setProgressPercentage(watchPercentage);
        progress.setLastAccessed(LocalDateTime.now());

        if (progress.getTimeSpentMinutes() == null) {
            progress.setTimeSpentMinutes(0);
        }

        boolean isWatched = watchPercentage >= 90;
        if (isWatched) {
            progress.setIsCompleted(true);
            progress.setCompletedAt(LocalDateTime.now());
        } else {
            progress.setIsCompleted(false);
            progress.setCompletedAt(null);
        }

        UserProgress savedProgress = progressRepository.save(progress);
        return ProgressDTO.fromEntity(savedProgress);
    }

    @Transactional
    public ProgressDTO markStudyMaterialAsCompleted(Long userId, Long materialId) {
        return updateStudyMaterialProgress(userId, materialId, 100);
    }

    @Transactional
    public ProgressDTO markVideoAsWatched(Long userId, Long videoId) {
        return updateVideoProgress(userId, videoId, 100);
    }

    public ProgressDTO getStudyMaterialProgress(Long userId, Long materialId) {
        Optional<UserProgress> progressOpt = progressRepository
                .findByUserIdAndStudyMaterialId(userId, materialId);

        if (progressOpt.isPresent()) {
            return ProgressDTO.fromEntity(progressOpt.get());
        } else {
            ProgressDTO dto = new ProgressDTO();
            dto.setUserId(userId);
            dto.setMaterialId(materialId);
            dto.setProgressPercentage(0);
            dto.setIsCompleted(false);
            dto.setContentType("STUDY_MATERIAL");
            dto.calculateStatus();
            return dto;
        }
    }

    public ProgressDTO getVideoProgress(Long userId, Long videoId) {
        Optional<UserProgress> progressOpt = progressRepository
                .findByUserIdAndVideoId(userId, videoId);

        if (progressOpt.isPresent()) {
            return ProgressDTO.fromEntity(progressOpt.get());
        } else {
            ProgressDTO dto = new ProgressDTO();
            dto.setUserId(userId);
            dto.setVideoId(videoId);
            dto.setProgressPercentage(0);
            dto.setIsCompleted(false);
            dto.setContentType("VIDEO");
            dto.calculateStatus();
            return dto;
        }
    }

    public List<ProgressDTO> getUserProgress(Long userId) {
        if (!userRepository.existsById(userId)) {
            throw new UserNotFoundException("User not found with id: " + userId);
        }

        return progressRepository.findByUserId(userId).stream()
                .map(ProgressDTO::fromEntity)
                .collect(Collectors.toList());
    }

    // ========== PROGRESS SUMMARY METHOD ==========
    public ProgressSummaryDTO getUserProgressSummary(Long userId) {
        if (!userRepository.existsById(userId)) {
            throw new UserNotFoundException("User not found with id: " + userId);
        }

        ProgressSummaryDTO summary = new ProgressSummaryDTO();
        summary.setUserId(userId);

        User user = userRepository.findById(userId).get();
        summary.setUsername(user.getUsername());
        summary.setFullName(user.getFullName());

        // Overall progress
        Long totalMaterials = studyMaterialRepository.count();
        Long completedMaterials = progressRepository.countCompletedStudyMaterials(userId);
        Double overallProgress = totalMaterials > 0 ? (completedMaterials * 100.0 / totalMaterials) : 0.0;
        summary.setOverallProgressPercentage(overallProgress);

        // Study streak
        Integer currentStreak = 0;
        try {
            LocalDateTime thirtyDaysAgo = LocalDateTime.now().minusDays(30);
            currentStreak = progressRepository.getCurrentStreak(userId, thirtyDaysAgo);
            if (currentStreak == null) currentStreak = 0;
        } catch (Exception e) {
            System.err.println("Error calculating streak: " + e.getMessage());
            currentStreak = 0;
        }
        summary.setCurrentStreak(currentStreak);

        // Last active
        LocalDateTime lastActive = progressRepository.findLastActivityByUserId(userId);
        summary.setLastActive(lastActive);

        // Study Materials stats
        Long inProgressMaterials = getInProgressStudyMaterialsCount(userId);
        Long notStartedMaterials = totalMaterials - completedMaterials - inProgressMaterials;

        summary.setTotalStudyMaterials(totalMaterials);
        summary.setCompletedStudyMaterials(completedMaterials);
        summary.setInProgressStudyMaterials(inProgressMaterials);
        summary.setNotStartedStudyMaterials(notStartedMaterials);
        summary.setStudyMaterialCompletionRate(
                totalMaterials > 0 ? (completedMaterials * 100.0 / totalMaterials) : 0.0
        );

        // Videos stats
        Long totalVideos = videoRepository.count();
        Long completedVideos = progressRepository.countWatchedVideos(userId);
        Long inProgressVideos = getInProgressVideosCount(userId);
        Long notStartedVideos = totalVideos - completedVideos - inProgressVideos;

        summary.setTotalVideos(totalVideos);
        summary.setCompletedVideos(completedVideos);
        summary.setInProgressVideos(inProgressVideos);
        summary.setNotStartedVideos(notStartedVideos);
        summary.setVideoCompletionRate(
                totalVideos > 0 ? (completedVideos * 100.0 / totalVideos) : 0.0
        );

        // Test stats
        Long totalTestsTaken = testAttemptRepository.countByUserIdAndStatus(userId, "COMPLETED");
        Long passedTests = testAttemptRepository.countByUserIdAndIsPassedTrue(userId);
        Long failedTests = totalTestsTaken - passedTests;

        summary.setTotalTestsTaken(totalTestsTaken);
        summary.setPassedTests(passedTests);
        summary.setFailedTests(failedTests);
        summary.setTestPassRate(
                totalTestsTaken > 0 ? (passedTests * 100.0 / totalTestsTaken) : 0.0
        );

        Double avgScore = testAttemptRepository.getAverageScoreByUserId(userId);
        summary.setAverageTestScore(avgScore != null ? avgScore : 0.0);

        return summary;
    }

    public List<ProgressDTO> getUserRecentActivity(Long userId, int limit) {
        if (!userRepository.existsById(userId)) {
            throw new UserNotFoundException("User not found with id: " + userId);
        }

        Pageable pageable = PageRequest.of(0, limit);
        return progressRepository.findRecentActivityByUserId(userId, pageable).stream()
                .map(ProgressDTO::fromEntity)
                .collect(Collectors.toList());
    }

    public List<ProgressDTO> getInProgressItems(Long userId) {
        if (!userRepository.existsById(userId)) {
            throw new UserNotFoundException("User not found with id: " + userId);
        }

        return progressRepository.findInProgressItems(userId).stream()
                .map(ProgressDTO::fromEntity)
                .collect(Collectors.toList());
    }

    public List<ProgressDTO> getCompletedStudyMaterials(Long userId) {
        if (!userRepository.existsById(userId)) {
            throw new UserNotFoundException("User not found with id: " + userId);
        }

        return progressRepository.findByUserIdAndIsCompletedTrueAndStudyMaterialIsNotNull(userId).stream()
                .map(ProgressDTO::fromEntity)
                .collect(Collectors.toList());
    }

    public List<ProgressDTO> getWatchedVideos(Long userId) {
        if (!userRepository.existsById(userId)) {
            throw new UserNotFoundException("User not found with id: " + userId);
        }

        return progressRepository.findByUserIdAndIsCompletedTrueAndVideoIsNotNull(userId).stream()
                .map(ProgressDTO::fromEntity)
                .collect(Collectors.toList());
    }

    public Map<String, Object> getCategoryWiseProgress(Long userId) {
        if (!userRepository.existsById(userId)) {
            throw new UserNotFoundException("User not found with id: " + userId);
        }

        List<Object[]> results = progressRepository.getCategoryWiseProgress(userId);
        Map<String, Object> categoryProgress = new HashMap<>();

        for (Object[] result : results) {
            String categoryName = (String) result[0];
            Long completedCount = (Long) result[1];
            Long totalCount = (Long) result[2];
            Double completionRate = (Double) result[3];

            Map<String, Object> categoryData = new HashMap<>();
            categoryData.put("completed", completedCount != null ? completedCount : 0L);
            categoryData.put("total", totalCount != null ? totalCount : 0L);
            categoryData.put("completionRate", completionRate != null ? completionRate : 0.0);

            categoryProgress.put(categoryName, categoryData);
        }

        return categoryProgress;
    }

    public Double getOverallProgressPercentage(Long userId) {
        if (!userRepository.existsById(userId)) {
            throw new UserNotFoundException("User not found with id: " + userId);
        }

        Long totalMaterials = studyMaterialRepository.count();
        Long completedMaterials = progressRepository.countCompletedStudyMaterials(userId);

        if (totalMaterials == 0) return 0.0;
        return (completedMaterials * 100.0 / totalMaterials);
    }

    public Integer getCurrentStreak(Long userId) {
        if (!userRepository.existsById(userId)) {
            throw new UserNotFoundException("User not found with id: " + userId);
        }

        try {
            LocalDateTime thirtyDaysAgo = LocalDateTime.now().minusDays(30);
            Integer streak = progressRepository.getCurrentStreak(userId, thirtyDaysAgo);
            return streak != null ? streak : 0;
        } catch (Exception e) {
            System.err.println("Error calculating streak: " + e.getMessage());
            return 0;
        }
    }

    public boolean hasCompletedStudyMaterial(Long userId, Long materialId) {
        return progressRepository.hasCompletedStudyMaterial(userId, materialId);
    }

    public boolean hasWatchedVideo(Long userId, Long videoId) {
        return progressRepository.hasWatchedVideo(userId, videoId);
    }

    @Transactional
    public void deleteUserProgress(Long userId) {
        if (!userRepository.existsById(userId)) {
            throw new UserNotFoundException("User not found with id: " + userId);
        }
        progressRepository.deleteByUserId(userId);
    }

    // ========== NEW METHODS FOR PROGRESS TRACKING ==========

    /**
     * Mark a test as completed for progress tracking
     */
    @Transactional
    public void markTestAsCompleted(Long userId, Long testId, Map<String, Object> testResult) {
        if (!userRepository.existsById(userId)) {
            throw new UserNotFoundException("User not found with id: " + userId);
        }

        try {
            List<TestAttempt> attempts = testAttemptRepository.findByUserIdAndMockTestIdOrderByStartTimeDesc(userId, testId);

            if (!attempts.isEmpty()) {
                TestAttempt latestAttempt = attempts.get(0);
                if (latestAttempt.getStatus().toString().equals("COMPLETED")) {
                    System.out.println("Test completed for user " + userId + " with score: " + latestAttempt.getPercentage());
                }
            }
        } catch (Exception e) {
            System.err.println("Error marking test as completed: " + e.getMessage());
        }
    }

    /**
     * Update study time for a material (incremental)
     */
    @Transactional
    public ProgressDTO updateStudyTime(Long userId, Long materialId, Integer additionalMinutes) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new UserNotFoundException("User not found with id: " + userId));

        StudyMaterial material = studyMaterialRepository.findById(materialId)
                .orElseThrow(() -> new RuntimeException("Study material not found with id: " + materialId));

        UserProgress progress = progressRepository
                .findByUserIdAndStudyMaterialId(userId, materialId)
                .orElse(new UserProgress());

        progress.setUser(user);
        progress.setStudyMaterial(material);

        int currentTime = progress.getTimeSpentMinutes() != null ? progress.getTimeSpentMinutes() : 0;
        int newTime = currentTime + additionalMinutes;
        progress.setTimeSpentMinutes(newTime);
        progress.setLastAccessed(LocalDateTime.now());

        int duration = material.getDurationMinutes() != null ? material.getDurationMinutes() : 60;
        int newProgress = Math.min((newTime * 100 / duration), 100);
        progress.setProgressPercentage(newProgress);

        if (newProgress >= 100) {
            progress.setIsCompleted(true);
            progress.setCompletedAt(LocalDateTime.now());
        }

        UserProgress savedProgress = progressRepository.save(progress);
        return ProgressDTO.fromEntity(savedProgress);
    }

    /**
     * Update watch time for a video (incremental)
     */
    @Transactional
    public ProgressDTO updateWatchTime(Long userId, Long videoId, Integer additionalSeconds) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new UserNotFoundException("User not found with id: " + userId));

        Video video = videoRepository.findById(videoId)
                .orElseThrow(() -> new RuntimeException("Video not found with id: " + videoId));

        UserProgress progress = progressRepository
                .findByUserIdAndVideoId(userId, videoId)
                .orElse(new UserProgress());

        progress.setUser(user);
        progress.setVideo(video);

        int currentSeconds = progress.getTimeSpentMinutes() != null ? progress.getTimeSpentMinutes() * 60 : 0;
        int newSeconds = currentSeconds + additionalSeconds;
        progress.setTimeSpentMinutes(newSeconds / 60);
        progress.setLastAccessed(LocalDateTime.now());

        int durationSeconds = video.getDurationSeconds() != null ? video.getDurationSeconds() :
                (video.getDurationMinutes() != null ? video.getDurationMinutes() * 60 : 1800);
        int newProgress = Math.min((newSeconds * 100 / durationSeconds), 100);
        progress.setProgressPercentage(newProgress);

        if (newProgress >= 90) {
            progress.setIsCompleted(true);
            progress.setCompletedAt(LocalDateTime.now());
        }

        UserProgress savedProgress = progressRepository.save(progress);
        return ProgressDTO.fromEntity(savedProgress);
    }

    /**
     * Get overall progress statistics for dashboard
     */
    public Map<String, Object> getDashboardStats(Long userId) {
        if (!userRepository.existsById(userId)) {
            throw new UserNotFoundException("User not found with id: " + userId);
        }

        Map<String, Object> stats = new HashMap<>();

        Long totalMaterials = studyMaterialRepository.count();
        Long completedMaterials = progressRepository.countCompletedStudyMaterials(userId);
        stats.put("totalMaterials", totalMaterials);
        stats.put("completedMaterials", completedMaterials);
        stats.put("materialsProgress", totalMaterials > 0 ? (completedMaterials * 100.0 / totalMaterials) : 0);

        Long totalVideos = videoRepository.count();
        Long watchedVideos = progressRepository.countWatchedVideos(userId);
        stats.put("totalVideos", totalVideos);
        stats.put("watchedVideos", watchedVideos);
        stats.put("videosProgress", totalVideos > 0 ? (watchedVideos * 100.0 / totalVideos) : 0);

        Long totalTests = testAttemptRepository.countByUserIdAndStatus(userId, "COMPLETED");
        Long passedTests = testAttemptRepository.countByUserIdAndIsPassedTrue(userId);
        Double avgScore = testAttemptRepository.getAverageScoreByUserId(userId);
        stats.put("totalTests", totalTests);
        stats.put("passedTests", passedTests);
        stats.put("averageScore", avgScore != null ? avgScore : 0);

        Integer totalTime = progressRepository.getTotalTimeSpentByUser(userId);
        stats.put("totalStudyTimeMinutes", totalTime != null ? totalTime : 0);

        Integer streak = getCurrentStreak(userId);
        stats.put("currentStreak", streak);

        return stats;
    }

    /**
     * Get weekly study activity for charts
     */
    public Map<String, Object> getWeeklyStudyActivity(Long userId) {
        if (!userRepository.existsById(userId)) {
            throw new UserNotFoundException("User not found with id: " + userId);
        }

        Map<String, Object> weeklyActivity = new HashMap<>();
        List<String> days = Arrays.asList("Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun");
        List<Integer> hours = new ArrayList<>();

        LocalDateTime weekStart = LocalDateTime.now().with(TemporalAdjusters.previousOrSame(DayOfWeek.MONDAY));

        for (int i = 0; i < 7; i++) {
            LocalDateTime dayStart = weekStart.plusDays(i);
            LocalDateTime dayEnd = dayStart.plusDays(1);
            final LocalDateTime finalDayStart = dayStart;
            final LocalDateTime finalDayEnd = dayEnd;

            List<UserProgress> dayProgress = progressRepository.findByUserId(userId).stream()
                    .filter(p -> p.getLastAccessed() != null &&
                            p.getLastAccessed().isAfter(finalDayStart) &&
                            p.getLastAccessed().isBefore(finalDayEnd))
                    .collect(Collectors.toList());

            int totalMinutes = dayProgress.stream()
                    .mapToInt(p -> p.getTimeSpentMinutes() != null ? p.getTimeSpentMinutes() : 0)
                    .sum();

            hours.add(totalMinutes / 60);
        }

        weeklyActivity.put("days", days);
        weeklyActivity.put("hours", hours);

        return weeklyActivity;
    }

    // Helper methods
    private Long getInProgressStudyMaterialsCount(Long userId) {
        List<UserProgress> inProgress = progressRepository.findInProgressItems(userId);
        return inProgress.stream()
                .filter(p -> p.getStudyMaterial() != null)
                .count();
    }

    private Long getInProgressVideosCount(Long userId) {
        List<UserProgress> inProgress = progressRepository.findInProgressItems(userId);
        return inProgress.stream()
                .filter(p -> p.getVideo() != null)
                .count();
    }

    public Object getWeeklyActivity(Long userId) {
        return null;
    }
}