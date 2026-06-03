// backend/src/main/java/com/trainyourmind/service/UserBookmarkService.java

package com.trainyourmind.service;

import com.trainyourmind.dto.UserBookmarkDTO;
import com.trainyourmind.exception.UserNotFoundException;
import com.trainyourmind.model.*;
import com.trainyourmind.repository.*;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageImpl;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class UserBookmarkService {

    private final UserBookmarkRepository bookmarkRepository;
    private final UserRepository userRepository;
    private final StudyMaterialRepository studyMaterialRepository;
    private final VideoRepository videoRepository;
    private final QuestionRepository questionRepository;

    // Constructor - THIS WAS MISSING
    public UserBookmarkService(
            UserBookmarkRepository bookmarkRepository,
            UserRepository userRepository,
            StudyMaterialRepository studyMaterialRepository,
            VideoRepository videoRepository,
            QuestionRepository questionRepository) {
        this.bookmarkRepository = bookmarkRepository;
        this.userRepository = userRepository;
        this.studyMaterialRepository = studyMaterialRepository;
        this.videoRepository = videoRepository;
        this.questionRepository = questionRepository;
    }

    @Transactional
    public UserBookmarkDTO addStudyMaterialBookmark(Long userId, Long materialId, String notes, String tags) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new UserNotFoundException("User not found with id: " + userId));

        StudyMaterial material = studyMaterialRepository.findById(materialId)
                .orElseThrow(() -> new RuntimeException("Study material not found with id: " + materialId));

        // Check if already bookmarked
        if (bookmarkRepository.findByUserIdAndStudyMaterialId(userId, materialId).isPresent()) {
            throw new RuntimeException("Study material already bookmarked");
        }

        UserBookmark bookmark = new UserBookmark();
        bookmark.setUser(user);
        bookmark.setStudyMaterial(material);
        bookmark.setNotes(notes);
        bookmark.setTags(tags);

        UserBookmark savedBookmark = bookmarkRepository.save(bookmark);
        return UserBookmarkDTO.fromEntity(savedBookmark);
    }

    @Transactional
    public UserBookmarkDTO addVideoBookmark(Long userId, Long videoId, String notes, String tags) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new UserNotFoundException("User not found with id: " + userId));

        Video video = videoRepository.findById(videoId)
                .orElseThrow(() -> new RuntimeException("Video not found with id: " + videoId));

        if (bookmarkRepository.findByUserIdAndVideoId(userId, videoId).isPresent()) {
            throw new RuntimeException("Video already bookmarked");
        }

        UserBookmark bookmark = new UserBookmark();
        bookmark.setUser(user);
        bookmark.setVideo(video);
        bookmark.setNotes(notes);
        bookmark.setTags(tags);

        UserBookmark savedBookmark = bookmarkRepository.save(bookmark);
        return UserBookmarkDTO.fromEntity(savedBookmark);
    }

    @Transactional
    public UserBookmarkDTO addQuestionBookmark(Long userId, Long questionId, String notes, String tags) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new UserNotFoundException("User not found with id: " + userId));

        Question question = questionRepository.findById(questionId)
                .orElseThrow(() -> new RuntimeException("Question not found with id: " + questionId));

        if (bookmarkRepository.findByUserIdAndQuestionId(userId, questionId).isPresent()) {
            throw new RuntimeException("Question already bookmarked");
        }

        UserBookmark bookmark = new UserBookmark();
        bookmark.setUser(user);
        bookmark.setQuestion(question);
        bookmark.setNotes(notes);
        bookmark.setTags(tags);

        UserBookmark savedBookmark = bookmarkRepository.save(bookmark);
        return UserBookmarkDTO.fromEntity(savedBookmark);
    }

    public Page<UserBookmarkDTO> getUserBookmarks(Long userId, Pageable pageable) {
        // Verify user exists
        if (!userRepository.existsById(userId)) {
            throw new UserNotFoundException("User not found with id: " + userId);
        }

        return bookmarkRepository.findByUserId(userId, pageable)
                .map(UserBookmarkDTO::fromEntity);
    }

    public List<UserBookmarkDTO> getUserBookmarks(Long userId) {
        // Verify user exists
        if (!userRepository.existsById(userId)) {
            throw new UserNotFoundException("User not found with id: " + userId);
        }

        return bookmarkRepository.findByUserId(userId).stream()
                .map(UserBookmarkDTO::fromEntity)
                .collect(Collectors.toList());
    }

    public Page<UserBookmarkDTO> getUserBookmarksByType(Long userId, String type, Pageable pageable) {
        // Verify user exists
        if (!userRepository.existsById(userId)) {
            throw new UserNotFoundException("User not found with id: " + userId);
        }

        switch (type.toUpperCase()) {
            case "STUDY_MATERIAL":
                List<UserBookmark> materialBookmarks = bookmarkRepository.findByUserIdAndStudyMaterialIsNotNull(userId);
                return convertListToPage(materialBookmarks, pageable);

            case "VIDEO":
                List<UserBookmark> videoBookmarks = bookmarkRepository.findByUserIdAndVideoIsNotNull(userId);
                return convertListToPage(videoBookmarks, pageable);

            case "QUESTION":
                List<UserBookmark> questionBookmarks = bookmarkRepository.findByUserIdAndQuestionIsNotNull(userId);
                return convertListToPage(questionBookmarks, pageable);

            default:
                throw new IllegalArgumentException("Invalid bookmark type: " + type);
        }
    }

    // Helper method to convert list to page
    private Page<UserBookmarkDTO> convertListToPage(List<UserBookmark> bookmarks, Pageable pageable) {
        int start = (int) pageable.getOffset();
        int end = Math.min((start + pageable.getPageSize()), bookmarks.size());

        List<UserBookmarkDTO> content = bookmarks.subList(start, end).stream()
                .map(UserBookmarkDTO::fromEntity)
                .collect(Collectors.toList());

        return new PageImpl<>(content, pageable, bookmarks.size());
    }

    public List<UserBookmarkDTO> searchBookmarks(Long userId, String keyword) {
        // Verify user exists
        if (!userRepository.existsById(userId)) {
            throw new UserNotFoundException("User not found with id: " + userId);
        }

        return bookmarkRepository.searchBookmarks(userId, keyword).stream()
                .map(UserBookmarkDTO::fromEntity)
                .collect(Collectors.toList());
    }

    public List<UserBookmarkDTO> getRecentBookmarks(Long userId, int limit) {
        // Verify user exists
        if (!userRepository.existsById(userId)) {
            throw new UserNotFoundException("User not found with id: " + userId);
        }

        Pageable pageable = PageRequest.of(0, limit);
        return bookmarkRepository.findRecentBookmarks(userId, pageable).stream()
                .map(UserBookmarkDTO::fromEntity)
                .collect(Collectors.toList());
    }

    @Transactional
    public void removeStudyMaterialBookmark(Long userId, Long materialId) {
        if (!bookmarkRepository.isStudyMaterialBookmarked(userId, materialId)) {
            throw new RuntimeException("Bookmark not found");
        }
        bookmarkRepository.deleteStudyMaterialBookmark(userId, materialId);
    }

    @Transactional
    public void removeVideoBookmark(Long userId, Long videoId) {
        if (!bookmarkRepository.isVideoBookmarked(userId, videoId)) {
            throw new RuntimeException("Bookmark not found");
        }
        bookmarkRepository.deleteVideoBookmark(userId, videoId);
    }

    @Transactional
    public void removeQuestionBookmark(Long userId, Long questionId) {
        if (!bookmarkRepository.isQuestionBookmarked(userId, questionId)) {
            throw new RuntimeException("Bookmark not found");
        }
        bookmarkRepository.deleteQuestionBookmark(userId, questionId);
    }

    @Transactional
    public void removeBookmark(Long bookmarkId) {
        if (!bookmarkRepository.existsById(bookmarkId)) {
            throw new RuntimeException("Bookmark not found with id: " + bookmarkId);
        }
        bookmarkRepository.deleteById(bookmarkId);
    }

    @Transactional
    public UserBookmarkDTO updateBookmarkNotes(Long bookmarkId, String notes) {
        UserBookmark bookmark = bookmarkRepository.findById(bookmarkId)
                .orElseThrow(() -> new RuntimeException("Bookmark not found with id: " + bookmarkId));

        bookmark.setNotes(notes);
        UserBookmark updatedBookmark = bookmarkRepository.save(bookmark);
        return UserBookmarkDTO.fromEntity(updatedBookmark);
    }

    @Transactional
    public UserBookmarkDTO updateBookmarkTags(Long bookmarkId, String tags) {
        UserBookmark bookmark = bookmarkRepository.findById(bookmarkId)
                .orElseThrow(() -> new RuntimeException("Bookmark not found with id: " + bookmarkId));

        bookmark.setTags(tags);
        UserBookmark updatedBookmark = bookmarkRepository.save(bookmark);
        return UserBookmarkDTO.fromEntity(updatedBookmark);
    }

    public boolean isStudyMaterialBookmarked(Long userId, Long materialId) {
        return bookmarkRepository.isStudyMaterialBookmarked(userId, materialId);
    }

    public boolean isVideoBookmarked(Long userId, Long videoId) {
        return bookmarkRepository.isVideoBookmarked(userId, videoId);
    }

    public boolean isQuestionBookmarked(Long userId, Long questionId) {
        return bookmarkRepository.isQuestionBookmarked(userId, questionId);
    }

    public Long getBookmarkCountByUser(Long userId) {
        // Verify user exists
        if (!userRepository.existsById(userId)) {
            throw new UserNotFoundException("User not found with id: " + userId);
        }

        return bookmarkRepository.countByUserId(userId);
    }

    public Long getStudyMaterialBookmarkCount(Long userId) {
        return bookmarkRepository.countStudyMaterialBookmarks(userId);
    }

    public Long getVideoBookmarkCount(Long userId) {
        return bookmarkRepository.countVideoBookmarks(userId);
    }

    public Long getQuestionBookmarkCount(Long userId) {
        return bookmarkRepository.countQuestionBookmarks(userId);
    }

    public Long getTotalBookmarkCount() {
        return bookmarkRepository.count();
    }

    @Transactional
    public void deleteAllUserBookmarks(Long userId) {
        if (!userRepository.existsById(userId)) {
            throw new UserNotFoundException("User not found with id: " + userId);
        }
        bookmarkRepository.deleteByUserId(userId);
    }

    public UserBookmarkDTO getBookmarkById(Long bookmarkId) {
        UserBookmark bookmark = bookmarkRepository.findById(bookmarkId)
                .orElseThrow(() -> new RuntimeException("Bookmark not found with id: " + bookmarkId));
        return UserBookmarkDTO.fromEntity(bookmark);
    }
}