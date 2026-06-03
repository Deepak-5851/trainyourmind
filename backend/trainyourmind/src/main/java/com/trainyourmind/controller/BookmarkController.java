// backend/src/main/java/com/trainyourmind/controller/BookmarkController.java
package com.trainyourmind.controller;

import com.trainyourmind.dto.UserBookmarkDTO;
import com.trainyourmind.dto.ErrorResponse;
import com.trainyourmind.service.UserBookmarkService;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/bookmarks")
@CrossOrigin(origins = "http://localhost:3000")
public class BookmarkController {

    private final UserBookmarkService bookmarkService;

    public BookmarkController(UserBookmarkService bookmarkService) {
        this.bookmarkService = bookmarkService;
    }

    @GetMapping("/user/{userId}")
    public ResponseEntity<?> getUserBookmarks(
            @PathVariable Long userId,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size,
            @RequestParam(defaultValue = "id") String sortBy,
            @RequestParam(defaultValue = "desc") String sortDirection) {

        try {
            Sort sort = sortDirection.equalsIgnoreCase("desc")
                    ? Sort.by(sortBy).descending()
                    : Sort.by(sortBy).ascending();
            Pageable pageable = PageRequest.of(page, size, sort);
            Page<UserBookmarkDTO> bookmarks = bookmarkService.getUserBookmarks(userId, pageable);
            return ResponseEntity.ok(bookmarks);
        } catch (Exception e) {
            return ResponseEntity
                    .status(HttpStatus.NOT_FOUND)
                    .body(new ErrorResponse(HttpStatus.NOT_FOUND.value(), e.getMessage()));
        }
    }

    @GetMapping("/user/{userId}/all")
    public ResponseEntity<?> getAllUserBookmarks(@PathVariable Long userId) {
        try {
            return ResponseEntity.ok(bookmarkService.getUserBookmarks(userId));
        } catch (Exception e) {
            return ResponseEntity
                    .status(HttpStatus.NOT_FOUND)
                    .body(new ErrorResponse(HttpStatus.NOT_FOUND.value(), e.getMessage()));
        }
    }

    @GetMapping("/user/{userId}/type/{type}")
    public ResponseEntity<?> getUserBookmarksByType(
            @PathVariable Long userId,
            @PathVariable String type,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {

        try {
            Pageable pageable = PageRequest.of(page, size);
            Page<UserBookmarkDTO> bookmarks = bookmarkService.getUserBookmarksByType(userId, type, pageable);
            return ResponseEntity.ok(bookmarks);
        } catch (IllegalArgumentException e) {
            return ResponseEntity
                    .status(HttpStatus.BAD_REQUEST)
                    .body(new ErrorResponse(HttpStatus.BAD_REQUEST.value(), e.getMessage()));
        } catch (Exception e) {
            return ResponseEntity
                    .status(HttpStatus.NOT_FOUND)
                    .body(new ErrorResponse(HttpStatus.NOT_FOUND.value(), e.getMessage()));
        }
    }

    @GetMapping("/{bookmarkId}")
    public ResponseEntity<?> getBookmarkById(@PathVariable Long bookmarkId) {
        try {
            UserBookmarkDTO bookmark = bookmarkService.getBookmarkById(bookmarkId);
            return ResponseEntity.ok(bookmark);
        } catch (Exception e) {
            return ResponseEntity
                    .status(HttpStatus.NOT_FOUND)
                    .body(new ErrorResponse(HttpStatus.NOT_FOUND.value(), e.getMessage()));
        }
    }

    @PostMapping("/study-material")
    public ResponseEntity<?> addStudyMaterialBookmark(
            @RequestParam Long userId,
            @RequestParam Long materialId,
            @RequestParam(required = false) String notes,
            @RequestParam(required = false) String tags) {
        try {
            UserBookmarkDTO bookmark = bookmarkService.addStudyMaterialBookmark(userId, materialId, notes, tags);
            return ResponseEntity.status(HttpStatus.CREATED).body(bookmark);
        } catch (Exception e) {
            return ResponseEntity
                    .status(HttpStatus.BAD_REQUEST)
                    .body(new ErrorResponse(HttpStatus.BAD_REQUEST.value(), e.getMessage()));
        }
    }

    @PostMapping("/video")
    public ResponseEntity<?> addVideoBookmark(
            @RequestParam Long userId,
            @RequestParam Long videoId,
            @RequestParam(required = false) String notes,
            @RequestParam(required = false) String tags) {
        try {
            UserBookmarkDTO bookmark = bookmarkService.addVideoBookmark(userId, videoId, notes, tags);
            return ResponseEntity.status(HttpStatus.CREATED).body(bookmark);
        } catch (Exception e) {
            return ResponseEntity
                    .status(HttpStatus.BAD_REQUEST)
                    .body(new ErrorResponse(HttpStatus.BAD_REQUEST.value(), e.getMessage()));
        }
    }

    @PostMapping("/question")
    public ResponseEntity<?> addQuestionBookmark(
            @RequestParam Long userId,
            @RequestParam Long questionId,
            @RequestParam(required = false) String notes,
            @RequestParam(required = false) String tags) {
        try {
            UserBookmarkDTO bookmark = bookmarkService.addQuestionBookmark(userId, questionId, notes, tags);
            return ResponseEntity.status(HttpStatus.CREATED).body(bookmark);
        } catch (Exception e) {
            return ResponseEntity
                    .status(HttpStatus.BAD_REQUEST)
                    .body(new ErrorResponse(HttpStatus.BAD_REQUEST.value(), e.getMessage()));
        }
    }

    @DeleteMapping("/study-material")
    public ResponseEntity<?> removeStudyMaterialBookmark(
            @RequestParam Long userId,
            @RequestParam Long materialId) {
        try {
            bookmarkService.removeStudyMaterialBookmark(userId, materialId);
            return ResponseEntity.ok("Bookmark removed successfully");
        } catch (Exception e) {
            return ResponseEntity
                    .status(HttpStatus.NOT_FOUND)
                    .body(new ErrorResponse(HttpStatus.NOT_FOUND.value(), e.getMessage()));
        }
    }

    @DeleteMapping("/video")
    public ResponseEntity<?> removeVideoBookmark(
            @RequestParam Long userId,
            @RequestParam Long videoId) {
        try {
            bookmarkService.removeVideoBookmark(userId, videoId);
            return ResponseEntity.ok("Bookmark removed successfully");
        } catch (Exception e) {
            return ResponseEntity
                    .status(HttpStatus.NOT_FOUND)
                    .body(new ErrorResponse(HttpStatus.NOT_FOUND.value(), e.getMessage()));
        }
    }

    @DeleteMapping("/question")
    public ResponseEntity<?> removeQuestionBookmark(
            @RequestParam Long userId,
            @RequestParam Long questionId) {
        try {
            bookmarkService.removeQuestionBookmark(userId, questionId);
            return ResponseEntity.ok("Bookmark removed successfully");
        } catch (Exception e) {
            return ResponseEntity
                    .status(HttpStatus.NOT_FOUND)
                    .body(new ErrorResponse(HttpStatus.NOT_FOUND.value(), e.getMessage()));
        }
    }

    @DeleteMapping("/{bookmarkId}")
    public ResponseEntity<?> removeBookmark(@PathVariable Long bookmarkId) {
        try {
            bookmarkService.removeBookmark(bookmarkId);
            return ResponseEntity.ok("Bookmark removed successfully");
        } catch (Exception e) {
            return ResponseEntity
                    .status(HttpStatus.NOT_FOUND)
                    .body(new ErrorResponse(HttpStatus.NOT_FOUND.value(), e.getMessage()));
        }
    }

    @PutMapping("/{bookmarkId}/notes")
    public ResponseEntity<?> updateBookmarkNotes(
            @PathVariable Long bookmarkId,
            @RequestParam String notes) {
        try {
            UserBookmarkDTO updated = bookmarkService.updateBookmarkNotes(bookmarkId, notes);
            return ResponseEntity.ok(updated);
        } catch (Exception e) {
            return ResponseEntity
                    .status(HttpStatus.NOT_FOUND)
                    .body(new ErrorResponse(HttpStatus.NOT_FOUND.value(), e.getMessage()));
        }
    }

    @PutMapping("/{bookmarkId}/tags")
    public ResponseEntity<?> updateBookmarkTags(
            @PathVariable Long bookmarkId,
            @RequestParam String tags) {
        try {
            UserBookmarkDTO updated = bookmarkService.updateBookmarkTags(bookmarkId, tags);
            return ResponseEntity.ok(updated);
        } catch (Exception e) {
            return ResponseEntity
                    .status(HttpStatus.NOT_FOUND)
                    .body(new ErrorResponse(HttpStatus.NOT_FOUND.value(), e.getMessage()));
        }
    }

    @GetMapping("/check/study-material")
    public ResponseEntity<?> isStudyMaterialBookmarked(
            @RequestParam Long userId,
            @RequestParam Long materialId) {
        try {
            boolean bookmarked = bookmarkService.isStudyMaterialBookmarked(userId, materialId);
            return ResponseEntity.ok(bookmarked);
        } catch (Exception e) {
            return ResponseEntity
                    .status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(new ErrorResponse(HttpStatus.INTERNAL_SERVER_ERROR.value(), e.getMessage()));
        }
    }

    @GetMapping("/check/video")
    public ResponseEntity<?> isVideoBookmarked(
            @RequestParam Long userId,
            @RequestParam Long videoId) {
        try {
            boolean bookmarked = bookmarkService.isVideoBookmarked(userId, videoId);
            return ResponseEntity.ok(bookmarked);
        } catch (Exception e) {
            return ResponseEntity
                    .status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(new ErrorResponse(HttpStatus.INTERNAL_SERVER_ERROR.value(), e.getMessage()));
        }
    }

    @GetMapping("/check/question")
    public ResponseEntity<?> isQuestionBookmarked(
            @RequestParam Long userId,
            @RequestParam Long questionId) {
        try {
            boolean bookmarked = bookmarkService.isQuestionBookmarked(userId, questionId);
            return ResponseEntity.ok(bookmarked);
        } catch (Exception e) {
            return ResponseEntity
                    .status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(new ErrorResponse(HttpStatus.INTERNAL_SERVER_ERROR.value(), e.getMessage()));
        }
    }

    @GetMapping("/user/{userId}/count")
    public ResponseEntity<?> getBookmarkCountByUser(@PathVariable Long userId) {
        try {
            Long count = bookmarkService.getBookmarkCountByUser(userId);
            return ResponseEntity.ok(count);
        } catch (Exception e) {
            return ResponseEntity
                    .status(HttpStatus.NOT_FOUND)
                    .body(new ErrorResponse(HttpStatus.NOT_FOUND.value(), e.getMessage()));
        }
    }

    @GetMapping("/user/{userId}/search")
    public ResponseEntity<?> searchBookmarks(
            @PathVariable Long userId,
            @RequestParam String keyword) {
        try {
            return ResponseEntity.ok(bookmarkService.searchBookmarks(userId, keyword));
        } catch (Exception e) {
            return ResponseEntity
                    .status(HttpStatus.BAD_REQUEST)
                    .body(new ErrorResponse(HttpStatus.BAD_REQUEST.value(), e.getMessage()));
        }
    }

    @GetMapping("/user/{userId}/recent")
    public ResponseEntity<?> getRecentBookmarks(
            @PathVariable Long userId,
            @RequestParam(defaultValue = "5") int limit) {
        try {
            return ResponseEntity.ok(bookmarkService.getRecentBookmarks(userId, limit));
        } catch (Exception e) {
            return ResponseEntity
                    .status(HttpStatus.NOT_FOUND)
                    .body(new ErrorResponse(HttpStatus.NOT_FOUND.value(), e.getMessage()));
        }
    }

    @DeleteMapping("/user/{userId}")
    public ResponseEntity<?> deleteAllUserBookmarks(@PathVariable Long userId) {
        try {
            bookmarkService.deleteAllUserBookmarks(userId);
            return ResponseEntity.ok("All bookmarks deleted successfully");
        } catch (Exception e) {
            return ResponseEntity
                    .status(HttpStatus.NOT_FOUND)
                    .body(new ErrorResponse(HttpStatus.NOT_FOUND.value(), e.getMessage()));
        }
    }
}