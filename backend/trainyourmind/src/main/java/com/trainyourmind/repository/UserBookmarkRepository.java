// backend/src/main/java/com/trainyourmind/repository/UserBookmarkRepository.java

package com.trainyourmind.repository;

import com.trainyourmind.model.UserBookmark;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;

@Repository
public interface UserBookmarkRepository extends JpaRepository<UserBookmark, Long> {

    // Find all bookmarks for a user
    List<UserBookmark> findByUserId(Long userId);

    Page<UserBookmark> findByUserId(Long userId, Pageable pageable);

    // Find specific bookmark types for a user
    List<UserBookmark> findByUserIdAndStudyMaterialIsNotNull(Long userId);

    List<UserBookmark> findByUserIdAndVideoIsNotNull(Long userId);

    List<UserBookmark> findByUserIdAndQuestionIsNotNull(Long userId);

    // Find specific bookmark
    Optional<UserBookmark> findByUserIdAndStudyMaterialId(Long userId, Long studyMaterialId);

    Optional<UserBookmark> findByUserIdAndVideoId(Long userId, Long videoId);

    Optional<UserBookmark> findByUserIdAndQuestionId(Long userId, Long questionId);

    // Check if item is bookmarked
    @Query("SELECT CASE WHEN COUNT(b) > 0 THEN true ELSE false END FROM UserBookmark b " +
            "WHERE b.user.id = :userId AND b.studyMaterial.id = :itemId")
    boolean isStudyMaterialBookmarked(@Param("userId") Long userId, @Param("itemId") Long itemId);

    @Query("SELECT CASE WHEN COUNT(b) > 0 THEN true ELSE false END FROM UserBookmark b " +
            "WHERE b.user.id = :userId AND b.video.id = :itemId")
    boolean isVideoBookmarked(@Param("userId") Long userId, @Param("itemId") Long itemId);

    @Query("SELECT CASE WHEN COUNT(b) > 0 THEN true ELSE false END FROM UserBookmark b " +
            "WHERE b.user.id = :userId AND b.question.id = :itemId")
    boolean isQuestionBookmarked(@Param("userId") Long userId, @Param("itemId") Long itemId);

    // Delete bookmark
    @Modifying
    @Transactional
    @Query("DELETE FROM UserBookmark b WHERE b.user.id = :userId AND b.studyMaterial.id = :itemId")
    void deleteStudyMaterialBookmark(@Param("userId") Long userId, @Param("itemId") Long itemId);

    @Modifying
    @Transactional
    @Query("DELETE FROM UserBookmark b WHERE b.user.id = :userId AND b.video.id = :itemId")
    void deleteVideoBookmark(@Param("userId") Long userId, @Param("itemId") Long itemId);


    @Modifying
    @Transactional
    @Query("DELETE FROM UserBookmark b WHERE b.user.id = :userId AND b.question.id = :itemId")
    void deleteQuestionBookmark(@Param("userId") Long userId, @Param("itemId") Long itemId);

    // Search bookmarks by notes or tags
    @Query("SELECT b FROM UserBookmark b WHERE b.user.id = :userId AND " +
            "(LOWER(b.notes) LIKE LOWER(CONCAT('%', :keyword, '%')) OR " +
            "LOWER(b.tags) LIKE LOWER(CONCAT('%', :keyword, '%')))")
    List<UserBookmark> searchBookmarks(@Param("userId") Long userId, @Param("keyword") String keyword);

    // Count bookmarks by type
    @Query("SELECT COUNT(b) FROM UserBookmark b WHERE b.user.id = :userId AND b.studyMaterial IS NOT NULL")
    Long countStudyMaterialBookmarks(@Param("userId") Long userId);

    @Query("SELECT COUNT(b) FROM UserBookmark b WHERE b.user.id = :userId AND b.video IS NOT NULL")
    Long countVideoBookmarks(@Param("userId") Long userId);

    @Query("SELECT COUNT(b) FROM UserBookmark b WHERE b.user.id = :userId AND b.question IS NOT NULL")
    Long countQuestionBookmarks(@Param("userId") Long userId);

    // Get recently bookmarked items
    @Query("SELECT b FROM UserBookmark b WHERE b.user.id = :userId ORDER BY b.createdAt DESC")
    List<UserBookmark> findRecentBookmarks(@Param("userId") Long userId, Pageable pageable);

    // Delete all bookmarks for a user
    @Modifying
    @Transactional
    @Query("SELECT COUNT(b) FROM UserBookmark b WHERE b.user.id = :userId")
    Long countByUserId(@Param("userId") Long userId);

    // Pagination methods for type-specific queries
    Page<UserBookmark> findByUserIdAndStudyMaterialIsNotNull(Long userId, Pageable pageable);

    Page<UserBookmark> findByUserIdAndVideoIsNotNull(Long userId, Pageable pageable);

    Page<UserBookmark> findByUserIdAndQuestionIsNotNull(Long userId, Pageable pageable);
    void deleteByUserId(Long userId);
}