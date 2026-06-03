// backend/src/main/java/com/trainyourmind/repository/ProgressRepository.java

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
public interface ProgressRepository extends JpaRepository<UserProgress, Long> {

    // Basic find methods
    List<UserProgress> findByUserId(Long userId);

    Optional<UserProgress> findByUserIdAndStudyMaterialId(Long userId, Long studyMaterialId);

    Optional<UserProgress> findByUserIdAndVideoId(Long userId, Long videoId);

    // Check existence
    boolean existsByUserIdAndStudyMaterialId(Long userId, Long studyMaterialId);

    boolean existsByUserIdAndVideoId(Long userId, Long videoId);

    // Find by completion status
    List<UserProgress> findByUserIdAndIsCompletedTrue(Long userId);

    List<UserProgress> findByUserIdAndIsCompletedFalse(Long userId);

    // Find by user and content type
    @Query("SELECT up FROM UserProgress up WHERE up.user.id = :userId AND up.studyMaterial IS NOT NULL")
    List<UserProgress> findUserStudyMaterialProgress(@Param("userId") Long userId);

    @Query("SELECT up FROM UserProgress up WHERE up.user.id = :userId AND up.video IS NOT NULL")
    List<UserProgress> findUserVideoProgress(@Param("userId") Long userId);

    // Find in-progress items (progress > 0 and < 100)
    @Query("SELECT up FROM UserProgress up WHERE up.user.id = :userId " +
            "AND up.progressPercentage > 0 AND up.progressPercentage < 100")
    List<UserProgress> findInProgressItems(@Param("userId") Long userId);

    // Find recently accessed
    @Query("SELECT up FROM UserProgress up WHERE up.user.id = :userId " +
            "ORDER BY up.lastAccessed DESC")
    List<UserProgress> findRecentActivity(@Param("userId") Long userId, Pageable pageable);

    // Count methods
    Long countByUserIdAndIsCompletedTrueAndStudyMaterialIsNotNull(Long userId);

    Long countByUserIdAndIsCompletedTrueAndVideoIsNotNull(Long userId);

    @Query("SELECT COUNT(up) FROM UserProgress up WHERE up.user.id = :userId " +
            "AND up.progressPercentage > 0 AND up.progressPercentage < 100")
    Long countInProgressItems(@Param("userId") Long userId);

    // Aggregate queries
    @Query("SELECT AVG(up.progressPercentage) FROM UserProgress up WHERE up.user.id = :userId")
    Double getAverageProgressByUser(@Param("userId") Long userId);

    @Query("SELECT SUM(up.timeSpentMinutes) FROM UserProgress up WHERE up.user.id = :userId")
    Integer getTotalTimeSpentByUser(@Param("userId") Long userId);

    @Query("SELECT SUM(up.timeSpentMinutes) FROM UserProgress up WHERE up.user.id = :userId " +
            "AND up.lastAccessed >= :startDate")
    Integer getTimeSpentSince(@Param("userId") Long userId, @Param("startDate") LocalDateTime startDate);

    @Query(value = """
SELECT AVG(TIMESTAMPDIFF(MINUTE, up.created_at, up.completed_at))
FROM user_progress up
WHERE up.study_material_id = :materialId
AND up.is_completed = true
""", nativeQuery = true)
    Double getAverageCompletionTimeForMaterial(@Param("materialId") Long materialId);

    // ========== FIXED STREAK CALCULATIONS - REMOVED DENSE_RANK ==========

    // FIXED: Simple streak calculation without DENSE_RANK
    @Query("SELECT COUNT(DISTINCT DATE(up.lastAccessed)) FROM UserProgress up " +
            "WHERE up.user.id = :userId AND up.lastAccessed >= :sinceDate")
    Integer getCurrentStreak(@Param("userId") Long userId, @Param("sinceDate") LocalDateTime sinceDate);

    // FIXED: Simple longest streak calculation
    @Query("SELECT COUNT(DISTINCT DATE(up.lastAccessed)) FROM UserProgress up WHERE up.user.id = :userId")
    Integer getLongestStreak(@Param("userId") Long userId);

    // Category-wise progress
    @Query("SELECT c.id, c.name, " +
            "COUNT(CASE WHEN up.isCompleted = true THEN 1 END) as completed, " +
            "COUNT(*) as total, " +
            "AVG(up.progressPercentage) as avgProgress " +
            "FROM UserProgress up " +
            "JOIN up.studyMaterial sm " +
            "JOIN sm.category c " +
            "WHERE up.user.id = :userId " +
            "GROUP BY c.id, c.name")
    List<Object[]> getCategoryWiseStudyProgress(@Param("userId") Long userId);

    @Query("SELECT c.id, c.name, " +
            "COUNT(CASE WHEN up.isCompleted = true THEN 1 END) as completed, " +
            "COUNT(*) as total, " +
            "AVG(up.progressPercentage) as avgProgress " +
            "FROM UserProgress up " +
            "JOIN up.video v " +
            "JOIN v.category c " +
            "WHERE up.user.id = :userId " +
            "GROUP BY c.id, c.name")
    List<Object[]> getCategoryWiseVideoProgress(@Param("userId") Long userId);

    // Time-based activity
    @Query("SELECT HOUR(up.lastAccessed) as hour, COUNT(up) as count " +
            "FROM UserProgress up " +
            "WHERE up.user.id = :userId " +
            "GROUP BY HOUR(up.lastAccessed)")
    List<Object[]> getHourlyActivity(@Param("userId") Long userId);

    @Query("SELECT DATE(up.lastAccessed) as date, COUNT(up) as count " +
            "FROM UserProgress up " +
            "WHERE up.user.id = :userId AND up.lastAccessed >= :startDate " +
            "GROUP BY DATE(up.lastAccessed) " +
            "ORDER BY date")
    List<Object[]> getDailyActivity(@Param("userId") Long userId,
                                    @Param("startDate") LocalDateTime startDate);

    @Query("SELECT WEEK(up.lastAccessed) as week, COUNT(up) as count " +
            "FROM UserProgress up " +
            "WHERE up.user.id = :userId AND up.lastAccessed >= :startDate " +
            "GROUP BY WEEK(up.lastAccessed) " +
            "ORDER BY week")
    List<Object[]> getWeeklyActivity(@Param("userId") Long userId,
                                     @Param("startDate") LocalDateTime startDate);

    @Query("SELECT MONTH(up.lastAccessed) as month, COUNT(up) as count " +
            "FROM UserProgress up " +
            "WHERE up.user.id = :userId AND up.lastAccessed >= :startDate " +
            "GROUP BY MONTH(up.lastAccessed) " +
            "ORDER BY month")
    List<Object[]> getMonthlyActivity(@Param("userId") Long userId,
                                      @Param("startDate") LocalDateTime startDate);

    // Last activity
    @Query("SELECT MAX(up.lastAccessed) FROM UserProgress up WHERE up.user.id = :userId")
    LocalDateTime getLastActivityDate(@Param("userId") Long userId);

    // Progress for specific content
    @Query("SELECT up.progressPercentage FROM UserProgress up " +
            "WHERE up.user.id = :userId AND up.studyMaterial.id = :materialId")
    Integer getStudyMaterialProgress(@Param("userId") Long userId, @Param("materialId") Long materialId);

    @Query("SELECT up.progressPercentage FROM UserProgress up " +
            "WHERE up.user.id = :userId AND up.video.id = :videoId")
    Integer getVideoProgress(@Param("userId") Long userId, @Param("videoId") Long videoId);

    // Completion statistics
    @Query("SELECT COUNT(up) FROM UserProgress up WHERE up.studyMaterial.id = :materialId AND up.isCompleted = true")
    Long countCompletionsForMaterial(@Param("materialId") Long materialId);

    @Query("SELECT COUNT(up) FROM UserProgress up WHERE up.video.id = :videoId AND up.isCompleted = true")
    Long countCompletionsForVideo(@Param("videoId") Long videoId);

    @Query("SELECT AVG(TIMESTAMPDIFF(MINUTE, up.createdAt, up.completedAt)) " +
            "FROM UserProgress up WHERE up.video.id = :videoId AND up.isCompleted = true")
    Double getAverageCompletionTimeForVideo(@Param("videoId") Long videoId);

    // Top performers
    @Query("SELECT up.user.id, COUNT(up) as completions " +
            "FROM UserProgress up " +
            "WHERE up.isCompleted = true " +
            "GROUP BY up.user.id " +
            "ORDER BY completions DESC")
    List<Object[]> getTopPerformingUsers(Pageable pageable);

    // Recent completions
    @Query("SELECT up FROM UserProgress up WHERE up.isCompleted = true " +
            "ORDER BY up.completedAt DESC")
    List<UserProgress> findRecentCompletions(Pageable pageable);

    // Delete methods
    void deleteByUserId(Long userId);

    void deleteByStudyMaterialId(Long studyMaterialId);

    void deleteByVideoId(Long videoId);
}