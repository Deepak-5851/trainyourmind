// backend/src/main/java/com/trainyourmind/repository/QuestionOptionRepository.java

package com.trainyourmind.repository;

import com.trainyourmind.model.QuestionOption;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;
import java.util.Optional;

@Repository
public interface QuestionOptionRepository extends JpaRepository<QuestionOption, Long> {

    // Find all options for a question ordered by display order
    List<QuestionOption> findByQuestionIdOrderByDisplayOrder(Long questionId);

    // Find correct option for a question
    Optional<QuestionOption> findByQuestionIdAndIsCorrectTrue(Long questionId);


    // Count options for a question
    Long countByQuestionId(Long questionId);

    // Count correct options for a question
    Long countByQuestionIdAndIsCorrectTrue(Long questionId);

    // Delete all options for a question
    @Modifying
    @Transactional
    @Query("DELETE FROM QuestionOption qo WHERE qo.question.id = :questionId")
    void deleteByQuestionId(@Param("questionId") Long questionId);

    // Get option text by ID
    @Query("SELECT qo.optionText FROM QuestionOption qo WHERE qo.id = :optionId")
    String getOptionTextById(@Param("optionId") Long optionId);

    // Check if option is correct
    @Query("SELECT qo.isCorrect FROM QuestionOption qo WHERE qo.id = :optionId")
    Boolean isOptionCorrect(@Param("optionId") Long optionId);

    // Get all option IDs for a question
    @Query("SELECT qo.id FROM QuestionOption qo WHERE qo.question.id = :questionId ORDER BY qo.displayOrder")
    List<Long> findOptionIdsByQuestionId(@Param("questionId") Long questionId);

    // Get correct option IDs for a question
    @Query("SELECT qo.id FROM QuestionOption qo WHERE qo.question.id = :questionId AND qo.isCorrect = true")
    List<Long> findCorrectOptionIdsByQuestionId(@Param("questionId") Long questionId);

    // Update option text
    @Modifying
    @Transactional
    @Query("UPDATE QuestionOption qo SET qo.optionText = :optionText WHERE qo.id = :optionId")
    void updateOptionText(@Param("optionId") Long optionId, @Param("optionText") String optionText);

    // Update option correctness
    @Modifying
    @Transactional
    @Query("UPDATE QuestionOption qo SET qo.isCorrect = :isCorrect WHERE qo.id = :optionId")
    void updateOptionCorrectness(@Param("optionId") Long optionId, @Param("isCorrect") Boolean isCorrect);

    // Update display order
    @Modifying
    @Transactional
    @Query("UPDATE QuestionOption qo SET qo.displayOrder = :displayOrder WHERE qo.id = :optionId")
    void updateDisplayOrder(@Param("optionId") Long optionId, @Param("displayOrder") Integer displayOrder);

    // Bulk update display orders
    @Modifying
    @Transactional
    @Query("UPDATE QuestionOption qo SET qo.displayOrder = :displayOrder " +
            "WHERE qo.question.id = :questionId AND qo.id = :optionId")
    void bulkUpdateDisplayOrder(@Param("questionId") Long questionId,
                                @Param("optionId") Long optionId,
                                @Param("displayOrder") Integer displayOrder);

    // Get statistics for options
    @Query("SELECT COUNT(qo) as totalOptions, " +
            "SUM(CASE WHEN qo.isCorrect = true THEN 1 ELSE 0 END) as correctOptions " +
            "FROM QuestionOption qo WHERE qo.question.id = :questionId")
    List<Object[]> getOptionStatistics(@Param("questionId") Long questionId);

    // Find most commonly selected options for a question
    @Query(value = "SELECT qo.id, qo.option_text, COUNT(ua.id) as selectionCount " +
            "FROM question_options qo " +
            "LEFT JOIN user_answers ua ON qo.id = ua.selected_option_id " +
            "WHERE qo.question_id = :questionId " +
            "GROUP BY qo.id, qo.option_text " +
            "ORDER BY selectionCount DESC", nativeQuery = true)
    List<Object[]> getOptionSelectionFrequency(@Param("questionId") Long questionId);

    // Validate if options exist for a question
    @Query("SELECT CASE WHEN COUNT(qo) = :expectedCount THEN true ELSE false END " +
            "FROM QuestionOption qo WHERE qo.question.id = :questionId")
    boolean validateOptionCount(@Param("questionId") Long questionId, @Param("expectedCount") int expectedCount);

    // Get maximum display order for a question
    @Query("SELECT COALESCE(MAX(qo.displayOrder), 0) FROM QuestionOption qo WHERE qo.question.id = :questionId")
    Integer getMaxDisplayOrder(@Param("questionId") Long questionId);

    // Find duplicate option texts for a question
    @Query("SELECT qo.optionText, COUNT(qo) FROM QuestionOption qo " +
            "WHERE qo.question.id = :questionId " +
            "GROUP BY qo.optionText HAVING COUNT(qo) > 1")
    List<Object[]> findDuplicateOptions(@Param("questionId") Long questionId);
}