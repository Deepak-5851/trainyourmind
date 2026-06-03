// backend/src/main/java/com/trainyourmind/repository/UserAnswerRepository.java
package com.trainyourmind.repository;

import com.trainyourmind.model.UserAnswer;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.util.Optional;

@Repository
public interface UserAnswerRepository extends JpaRepository<UserAnswer, Long> {

    Optional<UserAnswer> findByTestAttemptIdAndQuestionId(Long testAttemptId, Long questionId);

    List<UserAnswer> findByTestAttemptId(Long testAttemptId);

    List<UserAnswer> findByTestAttemptIdAndIsCorrectTrue(Long testAttemptId);

    long countByTestAttemptId(Long testAttemptId);
}