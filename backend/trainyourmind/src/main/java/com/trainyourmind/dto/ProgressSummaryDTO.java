// backend/src/main/java/com/trainyourmind/dto/ProgressSummaryDTO.java

package com.trainyourmind.dto;

import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class ProgressSummaryDTO {
    private Long userId;
    private String username;
    private String fullName;

    // Overall Statistics
    private Double overallProgressPercentage;
    private Integer totalStudyTimeMinutes;
    private Integer currentStreak;
    private Integer longestStreak;
    private LocalDateTime lastActive;

    // Study Materials Progress
    private Long totalStudyMaterials;
    private Long completedStudyMaterials;
    private Long inProgressStudyMaterials;
    private Long notStartedStudyMaterials;
    private Double studyMaterialCompletionRate;

    // Videos Progress
    private Long totalVideos;
    private Long completedVideos;
    private Long inProgressVideos;
    private Long notStartedVideos;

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

    public Double getOverallProgressPercentage() {
        return overallProgressPercentage;
    }

    public void setOverallProgressPercentage(Double overallProgressPercentage) {
        this.overallProgressPercentage = overallProgressPercentage;
    }

    public Integer getTotalStudyTimeMinutes() {
        return totalStudyTimeMinutes;
    }

    public void setTotalStudyTimeMinutes(Integer totalStudyTimeMinutes) {
        this.totalStudyTimeMinutes = totalStudyTimeMinutes;
    }

    public Integer getCurrentStreak() {
        return currentStreak;
    }

    public void setCurrentStreak(Integer currentStreak) {
        this.currentStreak = currentStreak;
    }

    public Integer getLongestStreak() {
        return longestStreak;
    }

    public void setLongestStreak(Integer longestStreak) {
        this.longestStreak = longestStreak;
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

    public Long getInProgressStudyMaterials() {
        return inProgressStudyMaterials;
    }

    public void setInProgressStudyMaterials(Long inProgressStudyMaterials) {
        this.inProgressStudyMaterials = inProgressStudyMaterials;
    }

    public Long getNotStartedStudyMaterials() {
        return notStartedStudyMaterials;
    }

    public void setNotStartedStudyMaterials(Long notStartedStudyMaterials) {
        this.notStartedStudyMaterials = notStartedStudyMaterials;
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

    public Long getCompletedVideos() {
        return completedVideos;
    }

    public void setCompletedVideos(Long completedVideos) {
        this.completedVideos = completedVideos;
    }

    public Long getInProgressVideos() {
        return inProgressVideos;
    }

    public void setInProgressVideos(Long inProgressVideos) {
        this.inProgressVideos = inProgressVideos;
    }

    public Long getNotStartedVideos() {
        return notStartedVideos;
    }

    public void setNotStartedVideos(Long notStartedVideos) {
        this.notStartedVideos = notStartedVideos;
    }

    public Double getVideoCompletionRate() {
        return videoCompletionRate;
    }

    public void setVideoCompletionRate(Double videoCompletionRate) {
        this.videoCompletionRate = videoCompletionRate;
    }

    public Long getTotalTestsTaken() {
        return totalTestsTaken;
    }

    public void setTotalTestsTaken(Long totalTestsTaken) {
        this.totalTestsTaken = totalTestsTaken;
    }

    public Long getPassedTests() {
        return passedTests;
    }

    public void setPassedTests(Long passedTests) {
        this.passedTests = passedTests;
    }

    public Long getFailedTests() {
        return failedTests;
    }

    public void setFailedTests(Long failedTests) {
        this.failedTests = failedTests;
    }

    public Double getTestPassRate() {
        return testPassRate;
    }

    public void setTestPassRate(Double testPassRate) {
        this.testPassRate = testPassRate;
    }

    public Double getAverageTestScore() {
        return averageTestScore;
    }

    public void setAverageTestScore(Double averageTestScore) {
        this.averageTestScore = averageTestScore;
    }

    public Double getHighestTestScore() {
        return highestTestScore;
    }

    public void setHighestTestScore(Double highestTestScore) {
        this.highestTestScore = highestTestScore;
    }

    public Double getLowestTestScore() {
        return lowestTestScore;
    }

    public void setLowestTestScore(Double lowestTestScore) {
        this.lowestTestScore = lowestTestScore;
    }

    public Long getTotalQuestionsAttempted() {
        return totalQuestionsAttempted;
    }

    public void setTotalQuestionsAttempted(Long totalQuestionsAttempted) {
        this.totalQuestionsAttempted = totalQuestionsAttempted;
    }

    public Long getCorrectAnswers() {
        return correctAnswers;
    }

    public void setCorrectAnswers(Long correctAnswers) {
        this.correctAnswers = correctAnswers;
    }

    public Long getIncorrectAnswers() {
        return incorrectAnswers;
    }

    public void setIncorrectAnswers(Long incorrectAnswers) {
        this.incorrectAnswers = incorrectAnswers;
    }

    public Long getSkippedQuestions() {
        return skippedQuestions;
    }

    public void setSkippedQuestions(Long skippedQuestions) {
        this.skippedQuestions = skippedQuestions;
    }

    public Double getAccuracyPercentage() {
        return accuracyPercentage;
    }

    public void setAccuracyPercentage(Double accuracyPercentage) {
        this.accuracyPercentage = accuracyPercentage;
    }

    public Map<String, CategoryProgress> getCategoryWiseProgress() {
        return categoryWiseProgress;
    }

    public void setCategoryWiseProgress(Map<String, CategoryProgress> categoryWiseProgress) {
        this.categoryWiseProgress = categoryWiseProgress;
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

    public Map<String, Integer> getDailyActivity() {
        return dailyActivity;
    }

    public void setDailyActivity(Map<String, Integer> dailyActivity) {
        this.dailyActivity = dailyActivity;
    }

    public Map<String, Integer> getWeeklyActivity() {
        return weeklyActivity;
    }

    public void setWeeklyActivity(Map<String, Integer> weeklyActivity) {
        this.weeklyActivity = weeklyActivity;
    }

    public Map<String, Double> getMonthlyProgress() {
        return monthlyProgress;
    }

    public void setMonthlyProgress(Map<String, Double> monthlyProgress) {
        this.monthlyProgress = monthlyProgress;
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

    public List<String> getRecentAchievements() {
        return recentAchievements;
    }

    public void setRecentAchievements(List<String> recentAchievements) {
        this.recentAchievements = recentAchievements;
    }

    public List<StudyMaterialDTO> getRecommendedMaterials() {
        return recommendedMaterials;
    }

    public void setRecommendedMaterials(List<StudyMaterialDTO> recommendedMaterials) {
        this.recommendedMaterials = recommendedMaterials;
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

    private Double videoCompletionRate;

    // Test Performance
    private Long totalTestsTaken;
    private Long passedTests;
    private Long failedTests;
    private Double testPassRate;
    private Double averageTestScore;
    private Double highestTestScore;
    private Double lowestTestScore;

    // Practice Questions
    private Long totalQuestionsAttempted;
    private Long correctAnswers;
    private Long incorrectAnswers;
    private Long skippedQuestions;
    private Double accuracyPercentage;

    // Category-wise Progress
    private Map<String, CategoryProgress> categoryWiseProgress;
    private List<String> strongCategories;
    private List<String> weakCategories;

    // Time-based Statistics
    private Map<String, Integer> dailyActivity;
    private Map<String, Integer> weeklyActivity;
    private Map<String, Double> monthlyProgress;

    // Achievements
    private Integer achievementPoints;
    private String currentLevel;
    private Integer nextLevelPoints;
    private List<String> recentAchievements;

    // Recommendations
    private List<StudyMaterialDTO> recommendedMaterials;
    private List<VideoDTO> recommendedVideos;
    private List<MockTestDTO> recommendedTests;

    // Nested class for category progress
    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    public static class CategoryProgress {
        private String categoryName;
        private Long categoryId;
        private Integer completedItems;
        private Integer totalItems;
        private Double completionPercentage;
        private Double accuracyPercentage;
        private Integer timeSpentMinutes;
    }
}