// backend/src/main/java/com/trainyourmind/repository/UserProgressRepository.java

package com.trainyourmind.repository;

import com.trainyourmind.model.UserProgress;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Repository
public interface UserProgressRepository extends JpaRepository<UserProgress, Long> {

    // Find by user
    List<UserProgress> findByUserId(Long userId);

    // Find by user with pagination
    List<UserProgress> findByUserIdOrderByLastAccessedDesc(Long userId, Pageable pageable);

    // Find specific progress for study material
    Optional<UserProgress> findByUserIdAndStudyMaterialId(Long userId, Long studyMaterialId);

    // Find specific progress for video
    Optional<UserProgress> findByUserIdAndVideoId(Long userId, Long videoId);

    // Find completed materials for user
    List<UserProgress> findByUserIdAndIsCompletedTrueAndStudyMaterialIsNotNull(Long userId);

    // Find completed videos for user
    List<UserProgress> findByUserIdAndIsCompletedTrueAndVideoIsNotNull(Long userId);

    // Find in-progress items for user
    @Query("SELECT up FROM UserProgress up WHERE up.user.id = :userId " +
            "AND up.isCompleted = false AND up.progressPercentage > 0")
    List<UserProgress> findInProgressItems(@Param("userId") Long userId);

    // Get recent activity
    @Query("SELECT up FROM UserProgress up WHERE up.user.id = :userId " +
            "ORDER BY up.lastAccessed DESC")
    List<UserProgress> findRecentActivityByUserId(@Param("userId") Long userId, Pageable pageable);

    // Count completed study materials
    @Query("SELECT COUNT(up) FROM UserProgress up WHERE up.user.id = :userId " +
            "AND up.isCompleted = true AND up.studyMaterial IS NOT NULL")
    Long countCompletedStudyMaterials(@Param("userId") Long userId);

    // Count watched videos
    @Query("SELECT COUNT(up) FROM UserProgress up WHERE up.user.id = :userId " +
            "AND up.isCompleted = true AND up.video IS NOT NULL")
    Long countWatchedVideos(@Param("userId") Long userId);

    // Get overall progress percentage
    @Query("SELECT AVG(up.progressPercentage) FROM UserProgress up WHERE up.user.id = :userId")
    Double getOverallProgressPercentage(@Param("userId") Long userId);

    // Get average completion time for material
    @Query("SELECT AVG(TIMESTAMPDIFF(MINUTE, up.lastAccessed, up.completedAt)) " +
            "FROM UserProgress up WHERE up.studyMaterial.id = :materialId AND up.isCompleted = true")
    Double getAverageCompletionTimeForMaterial(@Param("materialId") Long materialId);

    // Get average watch time for video
    @Query("SELECT AVG(up.progressPercentage) FROM UserProgress up WHERE up.video.id = :videoId")
    Double getAverageWatchTimeForVideo(@Param("videoId") Long videoId);

    // ========== ADD THIS MISSING METHOD - SIMPLE STREAK CALCULATION ==========
    @Query("SELECT COUNT(DISTINCT DATE(up.lastAccessed)) FROM UserProgress up " +
            "WHERE up.user.id = :userId AND up.lastAccessed >= :sinceDate")
    Integer getCurrentStreak(@Param("userId") Long userId, @Param("sinceDate") LocalDateTime sinceDate);

    // Get current study streak (original - may cause issues, keep for compatibility)
    @Query(value = "WITH daily_activity AS (" +
            "SELECT DATE(last_accessed) as activity_date, COUNT(*) as activity_count " +
            "FROM user_progress WHERE user_id = :userId " +
            "GROUP BY DATE(last_accessed) " +
            "HAVING activity_count > 0 ORDER BY activity_date DESC) " +
            "SELECT COUNT(*) FROM daily_activity da " +
            "WHERE da.activity_date >= DATE_SUB(CURDATE(), INTERVAL DENSE_RANK() OVER (ORDER BY da.activity_date DESC) DAY)",
            nativeQuery = true)
    Integer getCurrentStudyStreak(@Param("userId") Long userId);

    // Get category-wise progress
    @Query("SELECT c.name, " +
            "COUNT(CASE WHEN up.isCompleted = true THEN 1 END) as completed, " +
            "COUNT(*) as total, " +
            "AVG(up.progressPercentage) as avgProgress " +
            "FROM UserProgress up " +
            "LEFT JOIN up.studyMaterial sm " +
            "LEFT JOIN up.video v " +
            "LEFT JOIN sm.category c " +
            "LEFT JOIN v.category c2 " +
            "WHERE up.user.id = :userId " +
            "GROUP BY c.name, c2.name")
    List<Object[]> getCategoryWiseProgress(@Param("userId") Long userId);

    // Get weekly activity
    @Query("SELECT DAYOFWEEK(up.lastAccessed) as dayOfWeek, COUNT(up) as activityCount " +
            "FROM UserProgress up " +
            "WHERE up.user.id = :userId AND up.lastAccessed >= :weekStart " +
            "GROUP BY DAYOFWEEK(up.lastAccessed)")
    List<Object[]> getWeeklyActivity(@Param("userId") Long userId,
                                     @Param("weekStart") LocalDateTime weekStart);

    // Get monthly activity
    @Query("SELECT DATE(up.lastAccessed) as activityDate, COUNT(up) as activityCount " +
            "FROM UserProgress up " +
            "WHERE up.user.id = :userId AND up.lastAccessed >= :monthStart " +
            "GROUP BY DATE(up.lastAccessed)")
    List<Object[]> getMonthlyActivity(@Param("userId") Long userId,
                                      @Param("monthStart") LocalDateTime monthStart);

    // Get last activity timestamp
    @Query("SELECT MAX(up.lastAccessed) FROM UserProgress up WHERE up.user.id = :userId")
    LocalDateTime findLastActivityByUserId(@Param("userId") Long userId);

    // Check if user has completed a material
    @Query("SELECT CASE WHEN COUNT(up) > 0 THEN true ELSE false END FROM UserProgress up " +
            "WHERE up.user.id = :userId AND up.studyMaterial.id = :materialId AND up.isCompleted = true")
    boolean hasCompletedStudyMaterial(@Param("userId") Long userId, @Param("materialId") Long materialId);

    // Check if user has watched a video
    @Query("SELECT CASE WHEN COUNT(up) > 0 THEN true ELSE false END FROM UserProgress up " +
            "WHERE up.user.id = :userId AND up.video.id = :videoId AND up.isCompleted = true")
    boolean hasWatchedVideo(@Param("userId") Long userId, @Param("videoId") Long videoId);

    @Query("SELECT SUM(up.timeSpentMinutes) FROM UserProgress up WHERE up.user.id = :userId")
    Integer getTotalTimeSpentByUser(@Param("userId") Long userId);

    // Delete progress for a user
    void deleteByUserId(Long userId);
}