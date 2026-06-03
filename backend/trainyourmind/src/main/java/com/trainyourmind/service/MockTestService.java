// backend/src/main/java/com/trainyourmind/service/MockTestService.java
package com.trainyourmind.service;

import com.trainyourmind.dto.MockTestDTO;
import com.trainyourmind.dto.TestAttemptDTO;
import com.trainyourmind.dto.UserAnswerDTO;
import com.trainyourmind.exception.CategoryNotFoundException;
import com.trainyourmind.exception.MockTestNotFoundException;
import com.trainyourmind.exception.UserNotFoundException;
import com.trainyourmind.model.*;
import com.trainyourmind.repository.*;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class MockTestService {

    private final MockTestRepository mockTestRepository;
    private final MockTestQuestionRepository mockTestQuestionRepository;
    private final CategoryRepository categoryRepository;
    private final QuestionRepository questionRepository;
    private final QuestionOptionRepository optionRepository;
    private final TestAttemptRepository testAttemptRepository;
    private final UserAnswerRepository userAnswerRepository;
    private final UserRepository userRepository;

    public MockTestService(
            MockTestRepository mockTestRepository,
            MockTestQuestionRepository mockTestQuestionRepository,
            CategoryRepository categoryRepository,
            QuestionRepository questionRepository,
            QuestionOptionRepository optionRepository,
            TestAttemptRepository testAttemptRepository,
            UserAnswerRepository userAnswerRepository,
            UserRepository userRepository) {
        this.mockTestRepository = mockTestRepository;
        this.mockTestQuestionRepository = mockTestQuestionRepository;
        this.categoryRepository = categoryRepository;
        this.questionRepository = questionRepository;
        this.optionRepository = optionRepository;
        this.testAttemptRepository = testAttemptRepository;
        this.userAnswerRepository = userAnswerRepository;
        this.userRepository = userRepository;
    }

    // ==================== BASIC CRUD ====================

    public Page<MockTestDTO> getAllMockTests(Pageable pageable) {
        return mockTestRepository.findAll(pageable)
                .map(MockTestDTO::fromEntity);
    }

    public Page<MockTestDTO> getActiveMockTests(Pageable pageable) {
        return mockTestRepository.findByIsActiveTrue(pageable)
                .map(MockTestDTO::fromEntity);
    }

    public MockTestDTO getMockTestById(Long id) {
        MockTest mockTest = mockTestRepository.findById(id)
                .orElseThrow(() -> new MockTestNotFoundException("Mock test not found with id: " + id));
        return MockTestDTO.fromEntity(mockTest);
    }

    public MockTestDTO getMockTestWithQuestions(Long id) {
        MockTest mockTest = mockTestRepository.findById(id)
                .orElseThrow(() -> new MockTestNotFoundException("Mock test not found with id: " + id));
        return MockTestDTO.fromEntityWithQuestions(mockTest);
    }

    public Page<MockTestDTO> getMockTestsByCategory(Long categoryId, Pageable pageable) {
        if (!categoryRepository.existsById(categoryId)) {
            throw new CategoryNotFoundException("Category not found with id: " + categoryId);
        }
        return mockTestRepository.findByCategoryId(categoryId, pageable)
                .map(MockTestDTO::fromEntity);
    }

    // FIXED: Convert String to DifficultyLevel enum
    public Page<MockTestDTO> getMockTestsByDifficulty(String difficulty, Pageable pageable) {
        DifficultyLevel difficultyLevel;
        try {
            difficultyLevel = DifficultyLevel.valueOf(difficulty.toUpperCase());
        } catch (IllegalArgumentException e) {
            difficultyLevel = DifficultyLevel.INTERMEDIATE;
        }
        return mockTestRepository.findByDifficultyLevel(difficultyLevel, pageable)
                .map(MockTestDTO::fromEntity);
    }

    public Page<MockTestDTO> getPopularMockTests(Pageable pageable) {
        return mockTestRepository.findPopularTests(pageable)
                .map(MockTestDTO::fromEntity);
    }

    public Page<MockTestDTO> searchMockTests(String keyword, Pageable pageable) {
        if (keyword == null || keyword.trim().isEmpty()) {
            return Page.empty(pageable);
        }
        return mockTestRepository.search(keyword.trim(), pageable)
                .map(MockTestDTO::fromEntity);
    }

    // ==================== ADMIN OPERATIONS ====================

    @Transactional
    public MockTestDTO createMockTest(MockTestDTO mockTestDTO) {
        Category category = categoryRepository.findById(mockTestDTO.getCategoryId())
                .orElseThrow(() -> new CategoryNotFoundException("Category not found with id: " + mockTestDTO.getCategoryId()));

        MockTest mockTest = new MockTest();
        mockTest.setTitle(mockTestDTO.getTitle());
        mockTest.setDescription(mockTestDTO.getDescription());
        mockTest.setCategory(category);
        mockTest.setDurationMinutes(mockTestDTO.getDurationMinutes());
        mockTest.setTotalQuestions(mockTestDTO.getTotalQuestions() != null ? mockTestDTO.getTotalQuestions() : 0);
        mockTest.setPassingPercentage(mockTestDTO.getPassingPercentage() != null ? mockTestDTO.getPassingPercentage() : 40.0);
        mockTest.setDifficultyLevel(mockTestDTO.getDifficultyLevel());
        mockTest.setIsPremium(mockTestDTO.getIsPremium() != null ? mockTestDTO.getIsPremium() : false);
        mockTest.setIsActive(true);

        MockTest savedMockTest = mockTestRepository.save(mockTest);

        if (mockTestDTO.getQuestionIds() != null && !mockTestDTO.getQuestionIds().isEmpty()) {
            int order = 1;
            double totalMarks = 0.0;

            for (Long questionId : mockTestDTO.getQuestionIds()) {
                Question question = questionRepository.findById(questionId)
                        .orElseThrow(() -> new RuntimeException("Question not found with id: " + questionId));

                MockTestQuestion mockTestQuestion = new MockTestQuestion();
                mockTestQuestion.setMockTest(savedMockTest);
                mockTestQuestion.setQuestion(question);
                mockTestQuestion.setQuestionOrder(order++);
                mockTestQuestionRepository.save(mockTestQuestion);

                totalMarks += question.getMarks() != null ? question.getMarks() : 1.0;
            }

            savedMockTest.setTotalQuestions(mockTestDTO.getQuestionIds().size());
            savedMockTest.setTotalMarks(totalMarks);
            savedMockTest = mockTestRepository.save(savedMockTest);
        }

        return MockTestDTO.fromEntity(savedMockTest);
    }

    @Transactional
    public MockTestDTO updateMockTest(Long id, MockTestDTO mockTestDTO) {
        MockTest mockTest = mockTestRepository.findById(id)
                .orElseThrow(() -> new MockTestNotFoundException("Mock test not found with id: " + id));

        mockTest.setTitle(mockTestDTO.getTitle());
        mockTest.setDescription(mockTestDTO.getDescription());
        mockTest.setDurationMinutes(mockTestDTO.getDurationMinutes());
        mockTest.setPassingPercentage(mockTestDTO.getPassingPercentage());
        mockTest.setDifficultyLevel(mockTestDTO.getDifficultyLevel());
        mockTest.setIsPremium(mockTestDTO.getIsPremium() != null ? mockTestDTO.getIsPremium() : false);

        if (mockTestDTO.getCategoryId() != null &&
                (mockTest.getCategory() == null || !mockTestDTO.getCategoryId().equals(mockTest.getCategory().getId()))) {
            Category category = categoryRepository.findById(mockTestDTO.getCategoryId())
                    .orElseThrow(() -> new CategoryNotFoundException("Category not found with id: " + mockTestDTO.getCategoryId()));
            mockTest.setCategory(category);
        }

        if (mockTestDTO.getQuestionIds() != null && !mockTestDTO.getQuestionIds().isEmpty()) {
            mockTestQuestionRepository.deleteByMockTestId(id);

            int order = 1;
            double totalMarks = 0.0;

            for (Long questionId : mockTestDTO.getQuestionIds()) {
                Question question = questionRepository.findById(questionId)
                        .orElseThrow(() -> new RuntimeException("Question not found with id: " + questionId));

                MockTestQuestion mockTestQuestion = new MockTestQuestion();
                mockTestQuestion.setMockTest(mockTest);
                mockTestQuestion.setQuestion(question);
                mockTestQuestion.setQuestionOrder(order++);
                mockTestQuestionRepository.save(mockTestQuestion);

                totalMarks += question.getMarks() != null ? question.getMarks() : 1.0;
            }

            mockTest.setTotalQuestions(mockTestDTO.getQuestionIds().size());
            mockTest.setTotalMarks(totalMarks);
        }

        MockTest updatedMockTest = mockTestRepository.save(mockTest);
        return MockTestDTO.fromEntity(updatedMockTest);
    }

    @Transactional
    public void deleteMockTest(Long id) {
        if (!mockTestRepository.existsById(id)) {
            throw new MockTestNotFoundException("Mock test not found with id: " + id);
        }
        mockTestQuestionRepository.deleteByMockTestId(id);
        mockTestRepository.deleteById(id);
    }

    @Transactional
    public MockTestDTO toggleMockTestStatus(Long id) {
        MockTest mockTest = mockTestRepository.findById(id)
                .orElseThrow(() -> new MockTestNotFoundException("Mock test not found with id: " + id));
        mockTest.setIsActive(!mockTest.getIsActive());
        return MockTestDTO.fromEntity(mockTestRepository.save(mockTest));
    }

    // ==================== TEST ATTEMPTS ====================

    @Transactional
    public TestAttemptDTO startTest(Long userId, Long mockTestId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new UserNotFoundException("User not found with id: " + userId));

        MockTest mockTest = mockTestRepository.findById(mockTestId)
                .orElseThrow(() -> new MockTestNotFoundException("Mock test not found with id: " + mockTestId));

        var existingAttempt = testAttemptRepository
                .findByUserIdAndMockTestIdAndStatus(userId, mockTestId, TestStatus.IN_PROGRESS);

        if (existingAttempt.isPresent()) {
            return TestAttemptDTO.fromEntity(existingAttempt.get());
        }

        TestAttempt attempt = new TestAttempt();
        attempt.setUser(user);
        attempt.setMockTest(mockTest);
        attempt.setStartTime(LocalDateTime.now());
        attempt.setStatus(TestStatus.IN_PROGRESS);
        attempt.setTotalMarks(mockTest.getTotalMarks());

        TestAttempt savedAttempt = testAttemptRepository.save(attempt);
        return TestAttemptDTO.fromEntity(savedAttempt);
    }

    @Transactional
    public TestAttemptDTO submitAnswer(Long attemptId, UserAnswerDTO answerDTO) {
        TestAttempt attempt = testAttemptRepository.findById(attemptId)
                .orElseThrow(() -> new RuntimeException("Test attempt not found with id: " + attemptId));

        if (attempt.getStatus() != TestStatus.IN_PROGRESS) {
            throw new RuntimeException("Cannot submit answer for a test that is not in progress");
        }

        Question question = questionRepository.findById(answerDTO.getQuestionId())
                .orElseThrow(() -> new RuntimeException("Question not found with id: " + answerDTO.getQuestionId()));

        UserAnswer answer = userAnswerRepository
                .findByTestAttemptIdAndQuestionId(attemptId, answerDTO.getQuestionId())
                .orElse(new UserAnswer());

        answer.setTestAttempt(attempt);
        answer.setQuestion(question);

        if (answerDTO.getSelectedOptionId() != null) {
            QuestionOption selectedOption = optionRepository.findById(answerDTO.getSelectedOptionId())
                    .orElseThrow(() -> new RuntimeException("Option not found with id: " + answerDTO.getSelectedOptionId()));

            answer.setSelectedOption(selectedOption);
            answer.setIsCorrect(selectedOption.getIsCorrect());
            answer.setMarksObtained(selectedOption.getIsCorrect() ? question.getMarks() : 0.0);
        } else {
            answer.setSelectedOption(null);
            answer.setIsCorrect(false);
            answer.setMarksObtained(0.0);
        }

        answer.setTimeTakenSeconds(answerDTO.getTimeTakenSeconds());

        userAnswerRepository.save(answer);

        return TestAttemptDTO.fromEntity(attempt);
    }

    @Transactional
    public TestAttemptDTO completeTest(Long attemptId) {
        TestAttempt attempt = testAttemptRepository.findById(attemptId)
                .orElseThrow(() -> new RuntimeException("Test attempt not found with id: " + attemptId));

        if (attempt.getStatus() == TestStatus.COMPLETED) {
            return TestAttemptDTO.fromEntity(attempt);
        }

        List<UserAnswer> answers = userAnswerRepository.findByTestAttemptId(attemptId);

        double totalScore = answers.stream()
                .mapToDouble(UserAnswer::getMarksObtained)
                .sum();

        double maxMarks = answers.stream()
                .mapToDouble(a -> a.getQuestion().getMarks() != null ? a.getQuestion().getMarks() : 1.0)
                .sum();

        double percentage = maxMarks > 0 ? (totalScore / maxMarks) * 100 : 0;

        attempt.setEndTime(LocalDateTime.now());
        attempt.setScoreObtained(totalScore);
        attempt.setTotalMarks(maxMarks);
        attempt.setPercentage(percentage);
        attempt.setIsPassed(percentage >= attempt.getMockTest().getPassingPercentage());
        attempt.setStatus(TestStatus.COMPLETED);

        TestAttempt completedAttempt = testAttemptRepository.save(attempt);
        return TestAttemptDTO.fromEntity(completedAttempt);
    }

    public TestAttemptDTO getTestAttemptDetails(Long attemptId) {
        TestAttempt attempt = testAttemptRepository.findById(attemptId)
                .orElseThrow(() -> new RuntimeException("Test attempt not found with id: " + attemptId));
        return TestAttemptDTO.fromEntity(attempt);
    }

    public List<TestAttemptDTO> getUserTestHistory(Long userId) {
        if (!userRepository.existsById(userId)) {
            throw new UserNotFoundException("User not found with id: " + userId);
        }

        return testAttemptRepository.findByUserIdOrderByStartTimeDesc(userId).stream()
                .map(TestAttemptDTO::fromEntity)
                .collect(Collectors.toList());
    }

    public Double getAverageScoreForTest(Long mockTestId) {
        Double avgScore = testAttemptRepository.getAverageScoreForTest(mockTestId);
        return avgScore != null ? avgScore : 0.0;
    }

    public Long getTestAttemptCount(Long mockTestId) {
        return testAttemptRepository.countByMockTestId(mockTestId);
    }

    public Double getPassingRate(Long mockTestId) {
        Double passingRate = testAttemptRepository.getPassingRateForTest(mockTestId);
        return passingRate != null ? passingRate : 0.0;
    }

    public List<TestAttemptDTO> getTopScorers(Long mockTestId, int limit) {
        Pageable pageable = PageRequest.of(0, limit);
        return testAttemptRepository.findByMockTestIdOrderByPercentageDesc(mockTestId, pageable).stream()
                .map(TestAttemptDTO::fromEntity)
                .collect(Collectors.toList());
    }

    public void removeQuestionFromMockTest(Long mockTestId, Long questionId) {
    }

    public MockTestDTO addQuestionsToMockTest(Long mockTestId, List<Long> questionIds) {
        return null;
    }
}