// backend/src/main/java/com/trainyourmind/service/DashboardService.java
package com.trainyourmind.service;

import com.trainyourmind.dto.*;
import com.trainyourmind.exception.UserNotFoundException;
import com.trainyourmind.model.*;
import com.trainyourmind.repository.*;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.time.DayOfWeek;
import java.time.temporal.TemporalAdjusters;
import java.util.*;
import java.util.stream.Collectors;

@Service
public class DashboardService {

    private final UserRepository userRepository;
    private final StudyMaterialRepository studyMaterialRepository;
    private final VideoRepository videoRepository;
    private final MockTestRepository mockTestRepository;
    private final TestAttemptRepository testAttemptRepository;
    private final UserProgressRepository progressRepository;
    private final CategoryRepository categoryRepository;
    private final UserBookmarkRepository bookmarkRepository;
    private final QuestionRepository questionRepository;

    public DashboardService(
            UserRepository userRepository,
            StudyMaterialRepository studyMaterialRepository,
            VideoRepository videoRepository,
            MockTestRepository mockTestRepository,
            TestAttemptRepository testAttemptRepository,
            UserProgressRepository progressRepository,
            CategoryRepository categoryRepository,
            UserBookmarkRepository bookmarkRepository,
            QuestionRepository questionRepository) {
        this.userRepository = userRepository;
        this.studyMaterialRepository = studyMaterialRepository;
        this.videoRepository = videoRepository;
        this.mockTestRepository = mockTestRepository;
        this.testAttemptRepository = testAttemptRepository;
        this.progressRepository = progressRepository;
        this.categoryRepository = categoryRepository;
        this.bookmarkRepository = bookmarkRepository;
        this.questionRepository = questionRepository;
    }

    public DashboardDTO getUserDashboard(Long userId) {
        if (!userRepository.existsById(userId)) {
            throw new UserNotFoundException("User not found with id: " + userId);
        }

        User user = userRepository.findById(userId).get();

        DashboardDTO dashboard = new DashboardDTO();
        dashboard.setUserId(userId);
        dashboard.setUsername(user.getUsername());
        dashboard.setFullName(user.getFullName());

        // Get progress summary
        dashboard.setOverallProgress(getOverallProgress(userId));
        dashboard.setStudyStreak(getStudyStreakSafe(userId));  // CHANGED: use safe method
        dashboard.setLastActive(getLastActive(userId));

        // Get content statistics
        dashboard.setTotalStudyMaterials(getTotalStudyMaterials());
        dashboard.setCompletedStudyMaterials(getCompletedStudyMaterials(userId));
        dashboard.setStudyMaterialCompletionRate(calculateCompletionRate(
                getCompletedStudyMaterials(userId), getTotalStudyMaterials()));

        dashboard.setTotalVideos(getTotalVideos());
        dashboard.setWatchedVideos(getWatchedVideos(userId));
        dashboard.setVideoCompletionRate(calculateCompletionRate(
                getWatchedVideos(userId), getTotalVideos()));

        dashboard.setTotalMockTests(getTotalMockTests());
        dashboard.setAttemptedTests(getAttemptedTests(userId));
        dashboard.setPassedTests(getPassedTests(userId));
        dashboard.setTestPassRate(calculateCompletionRate(
                getPassedTests(userId), getAttemptedTests(userId)));

        // Get practice questions stats
        dashboard.setTotalPracticeQuestions(getTotalPracticeQuestions());
        dashboard.setAttemptedQuestions(getAttemptedQuestions(userId));
        dashboard.setCorrectAnswers(getCorrectAnswers(userId));
        dashboard.setAccuracyPercentage(calculateAccuracy(
                getCorrectAnswers(userId), getAttemptedQuestions(userId)));

        // Performance metrics
        dashboard.setAverageTestScore(getAverageTestScore(userId));
        dashboard.setAverageTimePerQuestion(getAverageTimePerQuestion(userId));
        dashboard.setTotalStudyTimeMinutes(getTotalStudyTimeMinutes(userId));
        dashboard.setWeeklyStudyTimeMinutes(getWeeklyStudyTimeMinutes(userId));

        // Category performance
        Map<String, Double> categoryProgress = getCategoryWiseProgress(userId);
        Map<String, Double> categoryAccuracy = getCategoryWiseAccuracy(userId);

        dashboard.setCategoryWiseProgress(categoryProgress);
        dashboard.setCategoryWiseAccuracy(categoryAccuracy);
        dashboard.setStrongCategories(getStrongCategories(categoryProgress, 70.0));
        dashboard.setWeakCategories(getWeakCategories(categoryProgress, 40.0));

        // Recent activities
        dashboard.setRecentActivities(getRecentActivities(userId));

        // Recommendations
        dashboard.setRecommendedStudyMaterials(getRecommendedStudyMaterials(userId));
        dashboard.setRecommendedVideos(getRecommendedVideos(userId));
        dashboard.setRecommendedTests(getRecommendedTests(userId));

        // Charts data
        dashboard.setWeeklyActivity(getWeeklyActivity(userId));
        dashboard.setMonthlyProgress(getMonthlyProgress(userId));
        dashboard.setTestScoreTrend(getTestScoreTrend(userId));
        dashboard.setCategoryDistribution(getCategoryDistribution(categoryProgress));

        // Leaderboard/Rank
        dashboard.setTotalUsers(Math.toIntExact(getTotalUsers()));
        dashboard.setUserRank(getUserRank(userId));
        dashboard.setPercentileRank(calculatePercentileRank(dashboard.getUserRank(), Long.valueOf(dashboard.getTotalUsers())));

        // Achievements
        dashboard.setAchievements(getUserAchievements(userId));
        dashboard.setAchievementPoints(getAchievementPoints(userId));
        dashboard.setCurrentLevel(calculateCurrentLevel(dashboard.getAchievementPoints()));
        dashboard.setNextLevelPoints(calculateNextLevelPoints(dashboard.getAchievementPoints()));

        return dashboard;
    }

    // Progress Summary Methods
    private Double getOverallProgress(Long userId) {
        Double progress = progressRepository.getOverallProgressPercentage(userId);
        return progress != null ? progress : 0.0;
    }

    // FIXED: Safe streak calculation without SQL errors
    private Integer getStudyStreakSafe(Long userId) {
        try {
            // Calculate streak based on last 30 days of activity
            LocalDateTime thirtyDaysAgo = LocalDateTime.now().minusDays(30);
            List<UserProgress> recentProgress = progressRepository.findRecentActivityByUserId(userId,
                    PageRequest.of(0, 100));

            Set<String> activeDays = new HashSet<>();
            for (UserProgress p : recentProgress) {
                if (p.getLastAccessed() != null && p.getLastAccessed().isAfter(thirtyDaysAgo)) {
                    activeDays.add(p.getLastAccessed().toLocalDate().toString());
                }
            }
            return activeDays.size();
        } catch (Exception e) {
            System.err.println("Error calculating streak: " + e.getMessage());
            return 0;
        }
    }

    private LocalDateTime getLastActive(Long userId) {
        return progressRepository.findLastActivityByUserId(userId);
    }

    // Content Statistics Methods
    private Long getTotalStudyMaterials() {
        return studyMaterialRepository.count();
    }

    private Long getCompletedStudyMaterials(Long userId) {
        return progressRepository.countCompletedStudyMaterials(userId);
    }

    private Long getTotalVideos() {
        return videoRepository.count();
    }

    private Long getWatchedVideos(Long userId) {
        return progressRepository.countWatchedVideos(userId);
    }

    private Long getTotalMockTests() {
        return mockTestRepository.count();
    }

    private Long getAttemptedTests(Long userId) {
        return testAttemptRepository.countByUserIdAndStatus(userId, "COMPLETED");
    }

    private Long getPassedTests(Long userId) {
        return testAttemptRepository.countByUserIdAndIsPassedTrue(userId);
    }

    private Double calculateCompletionRate(Long completed, Long total) {
        if (total == null || total == 0) return 0.0;
        return (completed * 100.0) / total;
    }

    // Practice Questions Methods
    private Long getTotalPracticeQuestions() {
        return questionRepository.count();
    }

    private Long getAttemptedQuestions(Long userId) {
        return 0L;
    }

    private Long getCorrectAnswers(Long userId) {
        return 0L;
    }

    private Double calculateAccuracy(Long correct, Long attempted) {
        if (attempted == null || attempted == 0) return 0.0;
        return (correct * 100.0) / attempted;
    }

    // Performance Metrics Methods
    private Double getAverageTestScore(Long userId) {
        Double avgScore = testAttemptRepository.getAverageScoreByUserId(userId);
        return avgScore != null ? avgScore : 0.0;
    }

    private Double getAverageTimePerQuestion(Long userId) {
        return 0.0;
    }

    private Integer getTotalStudyTimeMinutes(Long userId) {
        List<UserProgress> userProgress = progressRepository.findByUserId(userId);
        return userProgress.stream()
                .mapToInt(p -> p.getTimeSpentMinutes() != null ? p.getTimeSpentMinutes() : 0)
                .sum();
    }

    private Integer getWeeklyStudyTimeMinutes(Long userId) {
        LocalDateTime weekStart = LocalDateTime.now().with(TemporalAdjusters.previousOrSame(DayOfWeek.MONDAY));
        List<UserProgress> recentProgress = progressRepository
                .findRecentActivityByUserId(userId, PageRequest.of(0, 100));

        return recentProgress.stream()
                .filter(p -> p.getLastAccessed() != null && p.getLastAccessed().isAfter(weekStart))
                .mapToInt(p -> p.getTimeSpentMinutes() != null ? p.getTimeSpentMinutes() : 0)
                .sum();
    }

    // Category Performance Methods
    private Map<String, Double> getCategoryWiseProgress(Long userId) {
        List<Object[]> categoryProgress = progressRepository.getCategoryWiseProgress(userId);

        Map<String, Double> progressMap = new HashMap<>();

        for (Object[] result : categoryProgress) {
            String categoryName = (String) result[0];
            Double avgProgress = (Double) result[3];
            progressMap.put(categoryName, avgProgress != null ? avgProgress : 0.0);
        }

        return progressMap;
    }

    private Map<String, Double> getCategoryWiseAccuracy(Long userId) {
        return new HashMap<>();
    }

    private List<String> getStrongCategories(Map<String, Double> categoryProgress, Double threshold) {
        return categoryProgress.entrySet().stream()
                .filter(e -> e.getValue() >= threshold)
                .map(Map.Entry::getKey)
                .collect(Collectors.toList());
    }

    private List<String> getWeakCategories(Map<String, Double> categoryProgress, Double threshold) {
        return categoryProgress.entrySet().stream()
                .filter(e -> e.getValue() < threshold)
                .map(Map.Entry::getKey)
                .collect(Collectors.toList());
    }

    // Recent Activities Methods
    private List<RecentActivityDTO> getRecentActivities(Long userId) {
        Pageable pageable = PageRequest.of(0, 10);
        List<UserProgress> recentProgress = progressRepository.findRecentActivityByUserId(userId, pageable);

        return recentProgress.stream()
                .map(this::convertToRecentActivityDTO)
                .collect(Collectors.toList());
    }

    private RecentActivityDTO convertToRecentActivityDTO(UserProgress progress) {
        RecentActivityDTO dto = new RecentActivityDTO();
        dto.setId(progress.getId());

        if (progress.getStudyMaterial() != null) {
            dto.setActivityType("STUDY_MATERIAL");
            dto.setContentId(progress.getStudyMaterial().getId());
            dto.setContentTitle(progress.getStudyMaterial().getTitle());
            dto.setCategoryName(progress.getStudyMaterial().getCategory() != null ?
                    progress.getStudyMaterial().getCategory().getName() : null);
            dto.setDurationMinutes(progress.getStudyMaterial().getDurationMinutes());
            dto.setDifficultyLevel(progress.getStudyMaterial().getDifficultyLevel() != null ?
                    progress.getStudyMaterial().getDifficultyLevel().toString() : null);
        } else if (progress.getVideo() != null) {
            dto.setActivityType("VIDEO");
            dto.setContentId(progress.getVideo().getId());
            dto.setContentTitle(progress.getVideo().getTitle());
            dto.setCategoryName(progress.getVideo().getCategory() != null ?
                    progress.getVideo().getCategory().getName() : null);
            dto.setThumbnailUrl(progress.getVideo().getThumbnailUrl());
            dto.setDurationMinutes(progress.getVideo().getDurationMinutes());
        }

        dto.setActivityTypeDisplay();
        dto.setTimestamp(progress.getLastAccessed());
        dto.setProgressPercentage(progress.getProgressPercentage());
        dto.setStatus(progress.getIsCompleted() ? "COMPLETED" :
                (progress.getProgressPercentage() != null && progress.getProgressPercentage() > 0 ?
                        "IN_PROGRESS" : "NOT_STARTED"));

        return dto;
    }

    // Recommendations Methods
    private List<StudyMaterialDTO> getRecommendedStudyMaterials(Long userId) {
        List<Long> weakCategoryIds = getWeakCategoryIds(userId);
        if (weakCategoryIds.isEmpty()) {
            return Collections.emptyList();
        }
        return Collections.emptyList();
    }

    private List<VideoDTO> getRecommendedVideos(Long userId) {
        List<Long> weakCategoryIds = getWeakCategoryIds(userId);
        if (weakCategoryIds.isEmpty()) {
            return Collections.emptyList();
        }
        return Collections.emptyList();
    }

    private List<MockTestDTO> getRecommendedTests(Long userId) {
        List<Long> weakCategoryIds = getWeakCategoryIds(userId);
        if (weakCategoryIds.isEmpty()) {
            return Collections.emptyList();
        }
        return Collections.emptyList();
    }

    private List<Long> getWeakCategoryIds(Long userId) {
        Map<String, Double> categoryProgress = getCategoryWiseProgress(userId);
        List<Long> weakCategoryIds = new ArrayList<>();

        for (Map.Entry<String, Double> entry : categoryProgress.entrySet()) {
            if (entry.getValue() < 40.0) {
                categoryRepository.findByNameIgnoreCase(entry.getKey())
                        .ifPresent(cat -> weakCategoryIds.add(cat.getId()));
            }
        }
        return weakCategoryIds;
    }

    // Charts Data Methods
    private Map<String, Object> getWeeklyActivity(Long userId) {
        LocalDateTime weekStart = LocalDateTime.now().with(TemporalAdjusters.previousOrSame(DayOfWeek.MONDAY));
        List<Object[]> weeklyData = progressRepository.getWeeklyActivity(userId, weekStart);

        Map<String, Object> activity = new HashMap<>();
        List<String> days = Arrays.asList("Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday");
        List<Long> counts = new ArrayList<>(Collections.nCopies(7, 0L));

        for (Object[] data : weeklyData) {
            Integer dayOfWeek = (Integer) data[0];
            Long count = (Long) data[1];

            int index;
            if (dayOfWeek == 1) {
                index = 6;
            } else {
                index = dayOfWeek - 2;
            }

            if (index >= 0 && index < 7) {
                counts.set(index, count);
            }
        }

        activity.put("days", days);
        activity.put("counts", counts);
        return activity;
    }

    private Map<String, Object> getMonthlyProgress(Long userId) {
        LocalDateTime monthStart = LocalDateTime.now().minusDays(30);
        List<Object[]> monthlyData = progressRepository.getMonthlyActivity(userId, monthStart);

        Map<String, Object> progress = new HashMap<>();
        List<String> dates = new ArrayList<>();
        List<Long> counts = new ArrayList<>();

        for (Object[] data : monthlyData) {
            java.sql.Date date = (java.sql.Date) data[0];
            Long count = (Long) data[1];
            dates.add(date.toString());
            counts.add(count);
        }

        progress.put("dates", dates);
        progress.put("counts", counts);
        return progress;
    }

    private Map<String, Object> getTestScoreTrend(Long userId) {
        List<TestAttempt> attempts = testAttemptRepository.findByUserIdOrderByStartTimeDesc(userId);

        Map<String, Object> trend = new HashMap<>();
        List<String> dates = new ArrayList<>();
        List<Double> scores = new ArrayList<>();

        attempts.stream()
                .limit(10)
                .forEach(attempt -> {
                    if (attempt.getStartTime() != null && attempt.getPercentage() != null) {
                        dates.add(attempt.getStartTime().toLocalDate().toString());
                        scores.add(attempt.getPercentage());
                    }
                });

        trend.put("dates", dates);
        trend.put("scores", scores);
        return trend;
    }

    private Map<String, Object> getCategoryDistribution(Map<String, Double> categoryProgress) {
        Map<String, Object> distribution = new HashMap<>();
        distribution.put("categories", new ArrayList<>(categoryProgress.keySet()));
        distribution.put("values", new ArrayList<>(categoryProgress.values()));
        return distribution;
    }

    // Leaderboard/Rank Methods
    private Long getTotalUsers() {
        return userRepository.count();
    }

    private Integer getUserRank(Long userId) {
        return 1;
    }

    private Double calculatePercentileRank(Integer userRank, Long totalUsers) {
        if (userRank == null || totalUsers == null || totalUsers == 0) return 0.0;
        return ((totalUsers - userRank + 1) * 100.0) / totalUsers;
    }

    // Achievements Methods
    private List<String> getUserAchievements(Long userId) {
        List<String> achievements = new ArrayList<>();

        if (getAttemptedTests(userId) > 0) {
            achievements.add("First Test");
        }

        if (getStudyStreakSafe(userId) >= 7) {
            achievements.add("7-Day Streak");
        }

        if (getPassedTests(userId) >= 5) {
            achievements.add("5 Tests Passed");
        }

        if (getCompletedStudyMaterials(userId) >= 10) {
            achievements.add("10 Materials Completed");
        }

        if (getWatchedVideos(userId) >= 20) {
            achievements.add("20 Videos Watched");
        }

        return achievements;
    }

    private Integer getAchievementPoints(Long userId) {
        int points = 0;
        List<String> achievements = getUserAchievements(userId);

        if (achievements.contains("First Test")) points += 10;
        if (achievements.contains("7-Day Streak")) points += 50;
        if (achievements.contains("5 Tests Passed")) points += 30;
        if (achievements.contains("10 Materials Completed")) points += 40;
        if (achievements.contains("20 Videos Watched")) points += 40;

        return points;
    }

    private String calculateCurrentLevel(Integer points) {
        if (points == null) return "Beginner";
        if (points < 50) return "Beginner";
        if (points < 150) return "Intermediate";
        if (points < 300) return "Advanced";
        return "Expert";
    }

    private Integer calculateNextLevelPoints(Integer points) {
        if (points == null) return 50;
        if (points < 50) return 50 - points;
        if (points < 150) return 150 - points;
        if (points < 300) return 300 - points;
        return 0;
    }
}