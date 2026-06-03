// backend/src/main/java/com/trainyourmind/repository/MockTestQuestionRepository.java
package com.trainyourmind.repository;

import com.trainyourmind.model.MockTestQuestion;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;

@Repository
public interface MockTestQuestionRepository extends JpaRepository<MockTestQuestion, Long> {

    // Find all questions for a mock test ordered by question order
    List<MockTestQuestion> findByMockTestIdOrderByQuestionOrder(Long mockTestId);

    // Find specific question in a mock test - ADD THIS METHOD
    MockTestQuestion findByMockTestIdAndQuestionId(Long mockTestId, Long questionId);

    // Delete all questions for a mock test
    @Modifying
    @Transactional
    @Query("DELETE FROM MockTestQuestion mtq WHERE mtq.mockTest.id = :mockTestId")
    void deleteByMockTestId(@Param("mockTestId") Long mockTestId);

    // Count questions in a mock test
    Long countByMockTestId(Long mockTestId);

    // Check if a question is used in any mock test
    boolean existsByQuestionId(Long questionId);

    // Get question order
    @Query("SELECT mtq.questionOrder FROM MockTestQuestion mtq " +
            "WHERE mtq.mockTest.id = :mockTestId AND mtq.question.id = :questionId")
    Integer getQuestionOrder(@Param("mockTestId") Long mockTestId, @Param("questionId") Long questionId);

    // Update question order
    @Modifying
    @Transactional
    @Query("UPDATE MockTestQuestion mtq SET mtq.questionOrder = :newOrder " +
            "WHERE mtq.mockTest.id = :mockTestId AND mtq.question.id = :questionId")
    void updateQuestionOrder(@Param("mockTestId") Long mockTestId,
                             @Param("questionId") Long questionId,
                             @Param("newOrder") Integer newOrder);
}