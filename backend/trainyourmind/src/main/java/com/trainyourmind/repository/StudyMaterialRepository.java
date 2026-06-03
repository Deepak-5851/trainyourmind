// backend/src/main/java/com/trainyourmind/repository/StudyMaterialRepository.java

package com.trainyourmind.repository;

import com.trainyourmind.model.StudyMaterial;
import com.trainyourmind.model.DifficultyLevel;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface StudyMaterialRepository extends JpaRepository<StudyMaterial, Long> {

    // Find by category
    Page<StudyMaterial> findByCategoryId(Long categoryId, Pageable pageable);

    // Find by category and premium status
    Page<StudyMaterial> findByCategoryIdAndIsPremiumFalse(Long categoryId, Pageable pageable);

    Page<StudyMaterial> findByCategoryIdAndIsPremiumTrue(Long categoryId, Pageable pageable);

    // Find by difficulty level
    Page<StudyMaterial> findByDifficultyLevel(DifficultyLevel difficultyLevel, Pageable pageable);

    Page<StudyMaterial> findByDifficultyLevel(String difficultyLevel, Pageable pageable);

    // Find by active status
    Page<StudyMaterial> findByIsActiveTrue(Pageable pageable);

    // Search by title or description
    @Query("SELECT sm FROM StudyMaterial sm WHERE " +
            "LOWER(sm.title) LIKE LOWER(CONCAT('%', :keyword, '%')) OR " +
            "LOWER(sm.description) LIKE LOWER(CONCAT('%', :keyword, '%'))")
    Page<StudyMaterial> search(@Param("keyword") String keyword, Pageable pageable);

    // Find popular materials (most viewed)
    @Query("SELECT sm FROM StudyMaterial sm ORDER BY sm.viewsCount DESC")
    Page<StudyMaterial> findPopularStudyMaterials(Pageable pageable);

    // Find recent materials
    @Query("SELECT sm FROM StudyMaterial sm ORDER BY sm.createdAt DESC")
    Page<StudyMaterial> findRecentStudyMaterials(Pageable pageable);

    // Get total views count
    @Query("SELECT SUM(sm.viewsCount) FROM StudyMaterial sm")
    Long getTotalViewsCount();

    // Count by category
    Long countByCategoryId(Long categoryId);

    // Count by active status
    Long countByIsActiveTrue();

    // Find by content type
    Page<StudyMaterial> findByContentType(String contentType, Pageable pageable);

    // Find recommended materials based on category
    @Query("SELECT sm FROM StudyMaterial sm WHERE sm.category.id IN :categoryIds AND sm.isActive = true")
    List<StudyMaterial> findRecommendedByCategories(@Param("categoryIds") List<Long> categoryIds, Pageable pageable);

    // Find materials with most completions
    @Query("SELECT sm FROM StudyMaterial sm " +
            "JOIN UserProgress up ON sm.id = up.studyMaterial.id " +
            "WHERE up.isCompleted = true " +
            "GROUP BY sm.id ORDER BY COUNT(up.id) DESC")
    Page<StudyMaterial> findMostCompletedMaterials(Pageable pageable);
}