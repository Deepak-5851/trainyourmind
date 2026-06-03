// backend/src/main/java/com/trainyourmind/repository/MockTestRepository.java
package com.trainyourmind.repository;

import com.trainyourmind.model.MockTest;
import com.trainyourmind.model.DifficultyLevel;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface MockTestRepository extends JpaRepository<MockTest, Long> {

    // Find by category
    Page<MockTest> findByCategoryId(Long categoryId, Pageable pageable);

    // Find by difficulty level - USING ENUM, not String
    Page<MockTest> findByDifficultyLevel(DifficultyLevel difficultyLevel, Pageable pageable);

    // Find by active status
    Page<MockTest> findByIsActiveTrue(Pageable pageable);
    Page<MockTest> findByIsActiveFalse(Pageable pageable);

    // Find by premium status
    Page<MockTest> findByIsPremiumTrue(Pageable pageable);
    Page<MockTest> findByIsPremiumFalse(Pageable pageable);

    // Find by category and premium status
    Page<MockTest> findByCategoryIdAndIsPremium(Long categoryId, Boolean isPremium, Pageable pageable);

    // Find by category and active status
    Page<MockTest> findByCategoryIdAndIsActiveTrue(Long categoryId, Pageable pageable);

    // Find by category, premium, and active
    Page<MockTest> findByCategoryIdAndIsPremiumAndIsActiveTrue(Long categoryId, Boolean isPremium, Pageable pageable);

    // Find by difficulty and active status - USING ENUM
    Page<MockTest> findByDifficultyLevelAndIsActiveTrue(DifficultyLevel difficultyLevel, Pageable pageable);

    // Find free/premium by category
    Page<MockTest> findByCategoryIdAndIsPremiumFalse(Long categoryId, Pageable pageable);
    Page<MockTest> findByCategoryIdAndIsPremiumTrue(Long categoryId, Pageable pageable);

    // Search by keyword
    @Query("SELECT mt FROM MockTest mt WHERE " +
            "LOWER(mt.title) LIKE LOWER(CONCAT('%', :keyword, '%')) OR " +
            "LOWER(mt.description) LIKE LOWER(CONCAT('%', :keyword, '%'))")
    Page<MockTest> search(@Param("keyword") String keyword, Pageable pageable);

    // Search active tests
    @Query("SELECT mt FROM MockTest mt WHERE mt.isActive = true AND (" +
            "LOWER(mt.title) LIKE LOWER(CONCAT('%', :keyword, '%')) OR " +
            "LOWER(mt.description) LIKE LOWER(CONCAT('%', :keyword, '%')))")
    Page<MockTest> searchActive(@Param("keyword") String keyword, Pageable pageable);

    // Popular tests
    @Query("SELECT mt FROM MockTest mt ORDER BY SIZE(mt.attempts) DESC")
    Page<MockTest> findPopularTests(Pageable pageable);

    @Query("SELECT mt FROM MockTest mt WHERE mt.isActive = true ORDER BY SIZE(mt.attempts) DESC")
    Page<MockTest> findPopularActiveTests(Pageable pageable);

    // Recent tests
    Page<MockTest> findAllByOrderByCreatedAtDesc(Pageable pageable);
    Page<MockTest> findByIsActiveTrueOrderByCreatedAtDesc(Pageable pageable);

    // Count methods
    long countByIsActiveTrue();
    long countByIsActiveFalse();
    long countByIsPremiumTrue();
    long countByIsPremiumFalse();
    long countByCategoryId(Long categoryId);
    long countByCategoryIdAndIsActiveTrue(Long categoryId);
    long countByDifficultyLevel(DifficultyLevel difficultyLevel);

    // Existence checks
    boolean existsByIdAndIsActiveTrue(Long id);
    boolean existsByCategoryId(Long categoryId);

    // Bulk operations
    @Query("SELECT mt FROM MockTest mt WHERE mt.category.id IN :categoryIds AND mt.isActive = true")
    List<MockTest> findByCategoryIds(@Param("categoryIds") List<Long> categoryIds, Pageable pageable);

    @Query("SELECT mt FROM MockTest mt WHERE mt.difficultyLevel IN :difficulties AND mt.isActive = true")
    Page<MockTest> findByDifficulties(@Param("difficulties") List<DifficultyLevel> difficulties, Pageable pageable);
}