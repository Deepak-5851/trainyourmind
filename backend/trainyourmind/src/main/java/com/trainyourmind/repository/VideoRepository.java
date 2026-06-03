// backend/src/main/java/com/trainyourmind/repository/VideoRepository.java
package com.trainyourmind.repository;

import com.trainyourmind.model.Video;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface VideoRepository extends JpaRepository<Video, Long> {

    // Find by category
    Page<Video> findByCategoryId(Long categoryId, Pageable pageable);

    // Find by active status
    Page<Video> findByIsActiveTrue(Pageable pageable);

    // Find by premium status
    Page<Video> findByIsPremium(Boolean isPremium, Pageable pageable);

    // Find by category and active status
    Page<Video> findByCategoryIdAndIsActiveTrue(Long categoryId, Pageable pageable);

    // Search by title or description
    @Query("SELECT v FROM Video v WHERE " +
            "LOWER(v.title) LIKE LOWER(CONCAT('%', :keyword, '%')) OR " +
            "LOWER(v.description) LIKE LOWER(CONCAT('%', :keyword, '%'))")
    Page<Video> search(@Param("keyword") String keyword, Pageable pageable);

    // Find popular videos (most viewed)
    @Query("SELECT v FROM Video v WHERE v.isActive = true ORDER BY v.viewsCount DESC")
    Page<Video> findPopularVideos(Pageable pageable);

    // Find recent videos
    @Query("SELECT v FROM Video v WHERE v.isActive = true ORDER BY v.createdAt DESC")
    Page<Video> findRecentVideos(Pageable pageable);

    // Count by category
    Long countByCategoryId(Long categoryId);

    // Count active videos
    Long countByIsActiveTrue();

    // Find by multiple category IDs (for recommendations)
    @Query("SELECT v FROM Video v WHERE v.category.id IN :categoryIds AND v.isActive = true")
    Page<Video> findByCategoryIds(@Param("categoryIds") List<Long> categoryIds, Pageable pageable);

    // Find videos by provider (YouTube, Vimeo, etc.)
    Page<Video> findByVideoProvider(String videoProvider, Pageable pageable);

    // Find videos with duration less than specified minutes
    @Query("SELECT v FROM Video v WHERE v.durationMinutes <= :maxDuration AND v.isActive = true")
    Page<Video> findByMaxDuration(@Param("maxDuration") Integer maxDuration, Pageable pageable);

    // Get total view count
    @Query("SELECT SUM(v.viewsCount) FROM Video v")
    Long getTotalViewsCount();

    // Find unwatched videos for a user (based on progress)
    @Query("SELECT v FROM Video v WHERE v.id NOT IN " +
            "(SELECT up.video.id FROM UserProgress up WHERE up.user.id = :userId AND up.video IS NOT NULL)")
    Page<Video> findUnwatchedVideos(@Param("userId") Long userId, Pageable pageable);
}