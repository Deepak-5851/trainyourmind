// backend/src/main/java/com/trainyourmind/repository/QuestionRepository.java

package com.trainyourmind.repository;

import com.trainyourmind.model.Question;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface QuestionRepository extends JpaRepository<Question, Long> {

    // Find by category
    Page<Question> findByCategoryId(Long categoryId, Pageable pageable);

    // Find by difficulty level
    Page<Question> findByDifficultyLevel(String difficultyLevel, Pageable pageable);

    // Find by question type
    Page<Question> findByQuestionType(String questionType, Pageable pageable);

    // Search by question text
    @Query("SELECT q FROM Question q WHERE " +
            "LOWER(q.questionText) LIKE LOWER(CONCAT('%', :keyword, '%')) OR " +
            "LOWER(q.explanation) LIKE LOWER(CONCAT('%', :keyword, '%'))")
    Page<Question> search(@Param("keyword") String keyword, Pageable pageable);

    // Get random questions by category
    @Query(value = "SELECT * FROM questions WHERE category_id = :categoryId " +
            "ORDER BY RAND() LIMIT :count", nativeQuery = true)
    List<Question> findRandomQuestionsByCategory(@Param("categoryId") Long categoryId,
                                                 @Param("count") int count);

    // Get questions by category and difficulty
    Page<Question> findByCategoryIdAndDifficultyLevel(Long categoryId, String difficultyLevel, Pageable pageable);

    // Count by category
    Long countByCategoryId(Long categoryId);

    // Get average correct percentage for a question
    @Query("SELECT AVG(CASE WHEN ua.isCorrect = true THEN 1.0 ELSE 0.0 END) * 100 " +
            "FROM UserAnswer ua WHERE ua.question.id = :questionId")
    Double getAverageCorrectPercentage(@Param("questionId") Long questionId);

    // Find questions not used in a specific mock test
    @Query("SELECT q FROM Question q WHERE q.id NOT IN " +
            "(SELECT mtq.question.id FROM MockTestQuestion mtq WHERE mtq.mockTest.id = :mockTestId) " +
            "AND q.category.id = :categoryId")
    Page<Question> findAvailableQuestionsForMockTest(@Param("mockTestId") Long mockTestId,
                                                     @Param("categoryId") Long categoryId,
                                                     Pageable pageable);

    // Get total question count
    @Query("SELECT COUNT(q) FROM Question q WHERE q.isActive = true")
    Long getActiveQuestionCount();
}