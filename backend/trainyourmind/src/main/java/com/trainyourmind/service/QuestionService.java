// backend/src/main/java/com/trainyourmind/service/QuestionService.java
package com.trainyourmind.service;

import com.trainyourmind.dto.QuestionDTO;
import com.trainyourmind.dto.QuestionOptionDTO;
import com.trainyourmind.exception.CategoryNotFoundException;
import com.trainyourmind.exception.QuestionNotFoundException;
import com.trainyourmind.model.*;
import com.trainyourmind.repository.*;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class QuestionService {

    private final QuestionRepository questionRepository;
    private final QuestionOptionRepository optionRepository;
    private final CategoryRepository categoryRepository;

    public QuestionService(QuestionRepository questionRepository,
                           QuestionOptionRepository optionRepository,
                           CategoryRepository categoryRepository) {
        this.questionRepository = questionRepository;
        this.optionRepository = optionRepository;
        this.categoryRepository = categoryRepository;
    }

    @Transactional
    public QuestionDTO createQuestion(QuestionDTO questionDTO) {
        Category category = categoryRepository.findById(questionDTO.getCategoryId())
                .orElseThrow(() -> new CategoryNotFoundException("Category not found with id: " + questionDTO.getCategoryId()));

        Question question = new Question();
        question.setQuestionText(questionDTO.getQuestionText());
        question.setCategory(category);
        question.setDifficultyLevel(questionDTO.getDifficultyLevel());
        question.setQuestionType(questionDTO.getQuestionType() != null ? questionDTO.getQuestionType() : QuestionType.MCQ_SINGLE);
        question.setExplanation(questionDTO.getExplanation());
        question.setMarks(questionDTO.getMarks() != null ? questionDTO.getMarks() : 1.0);
        question.setIsActive(true);

        Question savedQuestion = questionRepository.save(question);

        // Save options
        if (questionDTO.getOptions() != null && !questionDTO.getOptions().isEmpty()) {
            int order = 1;
            for (QuestionOptionDTO optionDTO : questionDTO.getOptions()) {
                QuestionOption option = new QuestionOption();
                option.setQuestion(savedQuestion);
                option.setOptionText(optionDTO.getOptionText());
                option.setIsCorrect(optionDTO.getIsCorrect() != null ? optionDTO.getIsCorrect() : false);
                option.setDisplayOrder(order++);
                optionRepository.save(option);
            }
        }

        return getQuestionById(savedQuestion.getId());
    }

    // ADD THIS METHOD - Fixes the compilation error
    @Transactional
    public List<QuestionDTO> createQuestions(List<QuestionDTO> questionDTOs) {
        List<QuestionDTO> createdQuestions = new ArrayList<>();
        for (QuestionDTO questionDTO : questionDTOs) {
            createdQuestions.add(createQuestion(questionDTO));
        }
        return createdQuestions;
    }

    public QuestionDTO getQuestionById(Long id) {
        Question question = questionRepository.findById(id)
                .orElseThrow(() -> new QuestionNotFoundException("Question not found with id: " + id));
        return convertToDTO(question);
    }

    public Page<QuestionDTO> getAllQuestions(Pageable pageable) {
        return questionRepository.findAll(pageable)
                .map(this::convertToDTO);
    }

    public Page<QuestionDTO> getQuestionsByCategory(Long categoryId, Pageable pageable) {
        if (!categoryRepository.existsById(categoryId)) {
            throw new CategoryNotFoundException("Category not found with id: " + categoryId);
        }
        return questionRepository.findByCategoryId(categoryId, pageable)
                .map(this::convertToDTO);
    }

    public Page<QuestionDTO> getQuestionsByDifficulty(String difficulty, Pageable pageable) {
        return questionRepository.findByDifficultyLevel(difficulty.toUpperCase(), pageable)
                .map(this::convertToDTO);
    }

    public List<QuestionDTO> getRandomQuestionsByCategory(Long categoryId, int count) {
        if (!categoryRepository.existsById(categoryId)) {
            throw new CategoryNotFoundException("Category not found with id: " + categoryId);
        }
        return questionRepository.findRandomQuestionsByCategory(categoryId, count)
                .stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    public Page<QuestionDTO> searchQuestions(String keyword, Pageable pageable) {
        if (keyword == null || keyword.trim().isEmpty()) {
            return Page.empty(pageable);
        }
        return questionRepository.search(keyword.trim(), pageable)
                .map(this::convertToDTO);
    }

    @Transactional
    public QuestionDTO updateQuestion(Long id, QuestionDTO questionDTO) {
        Question question = questionRepository.findById(id)
                .orElseThrow(() -> new QuestionNotFoundException("Question not found with id: " + id));

        question.setQuestionText(questionDTO.getQuestionText());
        question.setDifficultyLevel(questionDTO.getDifficultyLevel());
        question.setQuestionType(questionDTO.getQuestionType());
        question.setExplanation(questionDTO.getExplanation());
        question.setMarks(questionDTO.getMarks());

        if (questionDTO.getCategoryId() != null &&
                !questionDTO.getCategoryId().equals(question.getCategory().getId())) {
            Category category = categoryRepository.findById(questionDTO.getCategoryId())
                    .orElseThrow(() -> new CategoryNotFoundException("Category not found"));
            question.setCategory(category);
        }

        // Update options
        if (questionDTO.getOptions() != null && !questionDTO.getOptions().isEmpty()) {
            optionRepository.deleteByQuestionId(id);

            int order = 1;
            for (QuestionOptionDTO optionDTO : questionDTO.getOptions()) {
                QuestionOption option = new QuestionOption();
                option.setQuestion(question);
                option.setOptionText(optionDTO.getOptionText());
                option.setIsCorrect(optionDTO.getIsCorrect());
                option.setDisplayOrder(order++);
                optionRepository.save(option);
            }
        }

        Question updatedQuestion = questionRepository.save(question);
        return convertToDTO(updatedQuestion);
    }

    @Transactional
    public void deleteQuestion(Long id) {
        if (!questionRepository.existsById(id)) {
            throw new QuestionNotFoundException("Question not found with id: " + id);
        }
        optionRepository.deleteByQuestionId(id);
        questionRepository.deleteById(id);
    }

    public Long getQuestionCountByCategory(Long categoryId) {
        return questionRepository.countByCategoryId(categoryId);
    }

    private QuestionDTO convertToDTO(Question question) {
        QuestionDTO dto = new QuestionDTO();
        dto.setId(question.getId());
        dto.setQuestionText(question.getQuestionText());

        if (question.getCategory() != null) {
            dto.setCategoryId(question.getCategory().getId());
            dto.setCategoryName(question.getCategory().getName());
        }

        dto.setDifficultyLevel(question.getDifficultyLevel());
        dto.setQuestionType(question.getQuestionType());
        dto.setExplanation(question.getExplanation());
        dto.setMarks(question.getMarks());
        dto.setIsActive(question.getIsActive());
        dto.setCreatedAt(question.getCreatedAt());

        if (question.getOptions() != null && !question.getOptions().isEmpty()) {
            List<QuestionOptionDTO> optionDTOs = new ArrayList<>();
            List<Long> correctIds = new ArrayList<>();

            for (QuestionOption option : question.getOptions()) {
                QuestionOptionDTO optionDTO = new QuestionOptionDTO();
                optionDTO.setId(option.getId());
                optionDTO.setOptionText(option.getOptionText());
                optionDTO.setIsCorrect(option.getIsCorrect());
                optionDTO.setDisplayOrder(option.getDisplayOrder());

                char label = (char) ('A' + option.getDisplayOrder() - 1);
                optionDTO.setOptionLabel(String.valueOf(label));

                optionDTOs.add(optionDTO);

                if (Boolean.TRUE.equals(option.getIsCorrect())) {
                    correctIds.add(option.getId());
                }
            }

            dto.setOptions(optionDTOs);
            dto.setCorrectOptionIds(correctIds);
        }

        return dto;
    }
}