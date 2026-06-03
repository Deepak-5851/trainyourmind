// backend/src/main/java/com/trainyourmind/repository/TestAttemptRepository.java
package com.trainyourmind.repository;

import com.trainyourmind.model.TestAttempt;
import com.trainyourmind.model.TestStatus;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface TestAttemptRepository extends JpaRepository<TestAttempt, Long> {

    // Find by user
    List<TestAttempt> findByUserIdOrderByStartTimeDesc(Long userId);
    Page<TestAttempt> findByUserId(Long userId, Pageable pageable);

    // Find by mock test
    List<TestAttempt> findByMockTestId(Long mockTestId);
    List<TestAttempt> findByMockTestIdOrderByPercentageDesc(Long mockTestId, Pageable pageable);

    // Find by user and mock test
    List<TestAttempt> findByUserIdAndMockTestIdOrderByStartTimeDesc(Long userId, Long mockTestId);
    Optional<TestAttempt> findByUserIdAndMockTestIdAndStatus(Long userId, Long mockTestId, TestStatus status);

    // Count methods
    Long countByUserIdAndStatus(Long userId, String status);
    Long countByUserIdAndIsPassedTrue(Long userId);
    Long countByMockTestId(Long mockTestId);

    // Statistics
    @Query("SELECT AVG(ta.percentage) FROM TestAttempt ta WHERE ta.user.id = :userId AND ta.status = 'COMPLETED'")
    Double getAverageScoreByUserId(@Param("userId") Long userId);

    @Query("SELECT AVG(ta.percentage) FROM TestAttempt ta WHERE ta.mockTest.id = :mockTestId AND ta.status = 'COMPLETED'")
    Double getAverageScoreForTest(@Param("mockTestId") Long mockTestId);

    @Query("SELECT (COUNT(CASE WHEN ta.isPassed = true THEN 1 END) * 100.0 / COUNT(*)) " +
            "FROM TestAttempt ta WHERE ta.mockTest.id = :mockTestId AND ta.status = 'COMPLETED'")
    Double getPassingRateForTest(@Param("mockTestId") Long mockTestId);

    // User rank - FIXED with @Query
    @Query("SELECT COUNT(ta) + 1 FROM TestAttempt ta " +
            "WHERE ta.mockTest.id = :mockTestId AND ta.percentage > :percentage AND ta.status = 'COMPLETED'")
    Long getUserRankForTest(@Param("mockTestId") Long mockTestId, @Param("percentage") Double percentage);

    // Find by status
    List<TestAttempt> findByStatus(TestStatus status);
    List<TestAttempt> findByUserIdAndStatus(Long userId, TestStatus status);
}