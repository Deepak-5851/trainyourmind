// backend/src/main/java/com/trainyourmind/dto/DashboardDTO.java

package com.trainyourmind.dto;

import lombok.*;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;

@Getter
@Setter
@Data
@NoArgsConstructor
@AllArgsConstructor
public class DashboardDTO {
    public Long getUserId() {
        return userId;
    }

    public void setUserId(Long userId) {
        this.userId = userId;
    }

    public String getUsername() {
        return username;
    }

    public void setUsername(String username) {
        this.username = username;
    }

    public String getFullName() {
        return fullName;
    }

    public void setFullName(String fullName) {
        this.fullName = fullName;
    }

    public Double getOverallProgress() {
        return overallProgress;
    }

    public void setOverallProgress(Double overallProgress) {
        this.overallProgress = overallProgress;
    }

    public Integer getStudyStreak() {
        return studyStreak;
    }

    public void setStudyStreak(Integer studyStreak) {
        this.studyStreak = studyStreak;
    }

    public LocalDateTime getLastActive() {
        return lastActive;
    }

    public void setLastActive(LocalDateTime lastActive) {
        this.lastActive = lastActive;
    }

    public Long getTotalStudyMaterials() {
        return totalStudyMaterials;
    }

    public void setTotalStudyMaterials(Long totalStudyMaterials) {
        this.totalStudyMaterials = totalStudyMaterials;
    }

    public Long getCompletedStudyMaterials() {
        return completedStudyMaterials;
    }

    public void setCompletedStudyMaterials(Long completedStudyMaterials) {
        this.completedStudyMaterials = completedStudyMaterials;
    }

    public Double getStudyMaterialCompletionRate() {
        return studyMaterialCompletionRate;
    }

    public void setStudyMaterialCompletionRate(Double studyMaterialCompletionRate) {
        this.studyMaterialCompletionRate = studyMaterialCompletionRate;
    }

    public Long getTotalVideos() {
        return totalVideos;
    }

    public void setTotalVideos(Long totalVideos) {
        this.totalVideos = totalVideos;
    }

    public Long getWatchedVideos() {
        return watchedVideos;
    }

    public void setWatchedVideos(Long watchedVideos) {
        this.watchedVideos = watchedVideos;
    }

    public Double getVideoCompletionRate() {
        return videoCompletionRate;
    }

    public void setVideoCompletionRate(Double videoCompletionRate) {
        this.videoCompletionRate = videoCompletionRate;
    }

    public Long getTotalMockTests() {
        return totalMockTests;
    }

    public void setTotalMockTests(Long totalMockTests) {
        this.totalMockTests = totalMockTests;
    }

    public Long getAttemptedTests() {
        return attemptedTests;
    }

    public void setAttemptedTests(Long attemptedTests) {
        this.attemptedTests = attemptedTests;
    }

    public Long getPassedTests() {
        return passedTests;
    }

    public void setPassedTests(Long passedTests) {
        this.passedTests = passedTests;
    }

    public Double getTestPassRate() {
        return testPassRate;
    }

    public void setTestPassRate(Double testPassRate) {
        this.testPassRate = testPassRate;
    }

    public Long getTotalPracticeQuestions() {
        return totalPracticeQuestions;
    }

    public void setTotalPracticeQuestions(Long totalPracticeQuestions) {
        this.totalPracticeQuestions = totalPracticeQuestions;
    }

    public Long getAttemptedQuestions() {
        return attemptedQuestions;
    }

    public void setAttemptedQuestions(Long attemptedQuestions) {
        this.attemptedQuestions = attemptedQuestions;
    }

    public Long getCorrectAnswers() {
        return correctAnswers;
    }

    public void setCorrectAnswers(Long correctAnswers) {
        this.correctAnswers = correctAnswers;
    }

    public Double getAccuracyPercentage() {
        return accuracyPercentage;
    }

    public void setAccuracyPercentage(Double accuracyPercentage) {
        this.accuracyPercentage = accuracyPercentage;
    }

    public Double getAverageTestScore() {
        return averageTestScore;
    }

    public void setAverageTestScore(Double averageTestScore) {
        this.averageTestScore = averageTestScore;
    }

    public Double getAverageTimePerQuestion() {
        return averageTimePerQuestion;
    }

    public void setAverageTimePerQuestion(Double averageTimePerQuestion) {
        this.averageTimePerQuestion = averageTimePerQuestion;
    }

    public Integer getTotalStudyTimeMinutes() {
        return totalStudyTimeMinutes;
    }

    public void setTotalStudyTimeMinutes(Integer totalStudyTimeMinutes) {
        this.totalStudyTimeMinutes = totalStudyTimeMinutes;
    }

    public Integer getWeeklyStudyTimeMinutes() {
        return weeklyStudyTimeMinutes;
    }

    public void setWeeklyStudyTimeMinutes(Integer weeklyStudyTimeMinutes) {
        this.weeklyStudyTimeMinutes = weeklyStudyTimeMinutes;
    }

    public List<String> getStrongCategories() {
        return strongCategories;
    }

    public void setStrongCategories(List<String> strongCategories) {
        this.strongCategories = strongCategories;
    }

    public List<String> getWeakCategories() {
        return weakCategories;
    }

    public void setWeakCategories(List<String> weakCategories) {
        this.weakCategories = weakCategories;
    }

    public Map<String, Double> getCategoryWiseProgress() {
        return categoryWiseProgress;
    }

    public void setCategoryWiseProgress(Map<String, Double> categoryWiseProgress) {
        this.categoryWiseProgress = categoryWiseProgress;
    }

    public Map<String, Double> getCategoryWiseAccuracy() {
        return categoryWiseAccuracy;
    }

    public void setCategoryWiseAccuracy(Map<String, Double> categoryWiseAccuracy) {
        this.categoryWiseAccuracy = categoryWiseAccuracy;
    }

    public List<RecentActivityDTO> getRecentActivities() {
        return recentActivities;
    }

    public void setRecentActivities(List<RecentActivityDTO> recentActivities) {
        this.recentActivities = recentActivities;
    }

    public List<RecentActivityDTO> getUpcomingDeadlines() {
        return upcomingDeadlines;
    }

    public void setUpcomingDeadlines(List<RecentActivityDTO> upcomingDeadlines) {
        this.upcomingDeadlines = upcomingDeadlines;
    }

    public List<StudyMaterialDTO> getRecommendedStudyMaterials() {
        return recommendedStudyMaterials;
    }

    public void setRecommendedStudyMaterials(List<StudyMaterialDTO> recommendedStudyMaterials) {
        this.recommendedStudyMaterials = recommendedStudyMaterials;
    }

    public List<VideoDTO> getRecommendedVideos() {
        return recommendedVideos;
    }

    public void setRecommendedVideos(List<VideoDTO> recommendedVideos) {
        this.recommendedVideos = recommendedVideos;
    }

    public List<MockTestDTO> getRecommendedTests() {
        return recommendedTests;
    }

    public void setRecommendedTests(List<MockTestDTO> recommendedTests) {
        this.recommendedTests = recommendedTests;
    }

    public Map<String, Object> getWeeklyActivity() {
        return weeklyActivity;
    }

    public void setWeeklyActivity(Map<String, Object> weeklyActivity) {
        this.weeklyActivity = weeklyActivity;
    }

    public Map<String, Object> getMonthlyProgress() {
        return monthlyProgress;
    }

    public void setMonthlyProgress(Map<String, Object> monthlyProgress) {
        this.monthlyProgress = monthlyProgress;
    }

    public Map<String, Object> getTestScoreTrend() {
        return testScoreTrend;
    }

    public void setTestScoreTrend(Map<String, Object> testScoreTrend) {
        this.testScoreTrend = testScoreTrend;
    }

    public Map<String, Object> getCategoryDistribution() {
        return categoryDistribution;
    }

    public void setCategoryDistribution(Map<String, Object> categoryDistribution) {
        this.categoryDistribution = categoryDistribution;
    }

    public Integer getUserRank() {
        return userRank;
    }

    public void setUserRank(Integer userRank) {
        this.userRank = userRank;
    }

    public Integer getTotalUsers() {
        return totalUsers;
    }

    public void setTotalUsers(Integer totalUsers) {
        this.totalUsers = totalUsers;
    }

    public Double getPercentileRank() {
        return percentileRank;
    }

    public void setPercentileRank(Double percentileRank) {
        this.percentileRank = percentileRank;
    }

    public List<String> getAchievements() {
        return achievements;
    }

    public void setAchievements(List<String> achievements) {
        this.achievements = achievements;
    }

    public Integer getAchievementPoints() {
        return achievementPoints;
    }

    public void setAchievementPoints(Integer achievementPoints) {
        this.achievementPoints = achievementPoints;
    }

    public String getCurrentLevel() {
        return currentLevel;
    }

    public void setCurrentLevel(String currentLevel) {
        this.currentLevel = currentLevel;
    }

    public Integer getNextLevelPoints() {
        return nextLevelPoints;
    }

    public void setNextLevelPoints(Integer nextLevelPoints) {
        this.nextLevelPoints = nextLevelPoints;
    }

    private Long userId;
    private String username;
    private String fullName;

    // Progress Summary
    private Double overallProgress;
    private Integer studyStreak;
    private LocalDateTime lastActive;

    // Content Statistics
    private Long totalStudyMaterials;
    private Long completedStudyMaterials;
    private Double studyMaterialCompletionRate;

    private Long totalVideos;
    private Long watchedVideos;
    private Double videoCompletionRate;

    private Long totalMockTests;
    private Long attemptedTests;
    private Long passedTests;
    private Double testPassRate;

    private Long totalPracticeQuestions;
    private Long attemptedQuestions;
    private Long correctAnswers;
    private Double accuracyPercentage;

    // Performance Metrics
    private Double averageTestScore;
    private Double averageTimePerQuestion;
    private Integer totalStudyTimeMinutes;
    private Integer weeklyStudyTimeMinutes;

    // Category Performance
    private List<String> strongCategories;
    private List<String> weakCategories;
    private Map<String, Double> categoryWiseProgress;
    private Map<String, Double> categoryWiseAccuracy;

    // Recent Activities
    private List<RecentActivityDTO> recentActivities;
    private List<RecentActivityDTO> upcomingDeadlines;

    // Recommendations
    private List<StudyMaterialDTO> recommendedStudyMaterials;
    private List<VideoDTO> recommendedVideos;
    private List<MockTestDTO> recommendedTests;

    // Charts Data
    private Map<String, Object> weeklyActivity;
    private Map<String, Object> monthlyProgress;
    private Map<String, Object> testScoreTrend;
    private Map<String, Object> categoryDistribution;

    // Leaderboard/Rank
    private Integer userRank;
    private Integer totalUsers;
    private Double percentileRank;

    // Achievements
    private List<String> achievements;
    private Integer achievementPoints;
    private String currentLevel;
    private Integer nextLevelPoints;
}