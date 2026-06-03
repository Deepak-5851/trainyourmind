// backend/src/main/java/com/trainyourmind/service/VideoService.java
package com.trainyourmind.service;

import com.trainyourmind.dto.VideoDTO;
import com.trainyourmind.exception.CategoryNotFoundException;
import com.trainyourmind.exception.VideoNotFoundException;
import com.trainyourmind.model.Category;
import com.trainyourmind.model.Video;
import com.trainyourmind.repository.CategoryRepository;
import com.trainyourmind.repository.VideoRepository;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class VideoService {

    private final VideoRepository videoRepository;
    private final CategoryRepository categoryRepository;

    public VideoService(VideoRepository videoRepository, CategoryRepository categoryRepository) {
        this.videoRepository = videoRepository;
        this.categoryRepository = categoryRepository;
    }

    @Transactional
    public VideoDTO addVideo(VideoDTO videoDTO) {
        Category category = categoryRepository.findById(videoDTO.getCategoryId())
                .orElseThrow(() -> new CategoryNotFoundException("Category not found with id: " + videoDTO.getCategoryId()));

        Video video = new Video();
        video.setTitle(videoDTO.getTitle());
        video.setDescription(videoDTO.getDescription());
        video.setCategory(category);
        video.setVideoUrl(videoDTO.getVideoUrl());
        video.setThumbnailUrl(videoDTO.getThumbnailUrl());
        video.setDurationMinutes(videoDTO.getDurationMinutes());
        video.setIsPremium(videoDTO.getIsPremium());
        video.setIsActive(true);
        video.setViewsCount(0L);

        Video savedVideo = videoRepository.save(video);
        return convertToDTO(savedVideo);
    }

    public Page<VideoDTO> getAllVideos(Pageable pageable) {
        return videoRepository.findAll(pageable)
                .map(this::convertToDTO);
    }

    public Page<VideoDTO> getActiveVideos(Pageable pageable) {
        return videoRepository.findByIsActiveTrue(pageable)
                .map(this::convertToDTO);
    }

    public Page<VideoDTO> getVideosByCategory(Long categoryId, Pageable pageable) {
        return videoRepository.findByCategoryId(categoryId, pageable)
                .map(this::convertToDTO);
    }

    // This method uses findByCategoryIds which we added to the repository
    public Page<VideoDTO> getVideosByCategoryIds(List<Long> categoryIds, Pageable pageable) {
        return videoRepository.findByCategoryIds(categoryIds, pageable)
                .map(this::convertToDTO);
    }

    public VideoDTO getVideoById(Long id) {
        Video video = videoRepository.findById(id)
                .orElseThrow(() -> new VideoNotFoundException("Video not found with id: " + id));
        video.incrementViewCount();
        return convertToDTO(videoRepository.save(video));
    }

    public Page<VideoDTO> searchVideos(String keyword, Pageable pageable) {
        return videoRepository.search(keyword, pageable)
                .map(this::convertToDTO);
    }

    public Page<VideoDTO> getPopularVideos(Pageable pageable) {
        return videoRepository.findPopularVideos(pageable)
                .map(this::convertToDTO);
    }

    public Page<VideoDTO> getRecentVideos(Pageable pageable) {
        return videoRepository.findRecentVideos(pageable)
                .map(this::convertToDTO);
    }

    @Transactional
    public VideoDTO updateVideo(Long id, VideoDTO videoDTO) {
        Video video = videoRepository.findById(id)
                .orElseThrow(() -> new VideoNotFoundException("Video not found with id: " + id));

        video.setTitle(videoDTO.getTitle());
        video.setDescription(videoDTO.getDescription());
        video.setVideoUrl(videoDTO.getVideoUrl());
        video.setThumbnailUrl(videoDTO.getThumbnailUrl());
        video.setDurationMinutes(videoDTO.getDurationMinutes());
        video.setIsPremium(videoDTO.getIsPremium());

        if (videoDTO.getCategoryId() != null && !videoDTO.getCategoryId().equals(video.getCategory().getId())) {
            Category category = categoryRepository.findById(videoDTO.getCategoryId())
                    .orElseThrow(() -> new CategoryNotFoundException("Category not found"));
            video.setCategory(category);
        }

        Video updatedVideo = videoRepository.save(video);
        return convertToDTO(updatedVideo);
    }

    @Transactional
    public void deleteVideo(Long id) {
        if (!videoRepository.existsById(id)) {
            throw new VideoNotFoundException("Video not found with id: " + id);
        }
        videoRepository.deleteById(id);
    }

    @Transactional
    public VideoDTO toggleVideoStatus(Long id) {
        Video video = videoRepository.findById(id)
                .orElseThrow(() -> new VideoNotFoundException("Video not found with id: " + id));
        video.setIsActive(!video.getIsActive());
        return convertToDTO(videoRepository.save(video));
    }

    public Long getTotalViewsCount() {
        Long count = videoRepository.getTotalViewsCount();
        return count != null ? count : 0L;
    }

    public Long getVideoCountByCategory(Long categoryId) {
        return videoRepository.countByCategoryId(categoryId);
    }

    public Page<VideoDTO> getVideosByProvider(String provider, Pageable pageable) {
        return videoRepository.findByVideoProvider(provider, pageable)
                .map(this::convertToDTO);
    }

    private VideoDTO convertToDTO(Video video) {
        VideoDTO dto = new VideoDTO();
        dto.setId(video.getId());
        dto.setTitle(video.getTitle());
        dto.setDescription(video.getDescription());
        dto.setVideoUrl(video.getVideoUrl());
        dto.setEmbedUrl(video.getEmbedUrl());
        dto.setThumbnailUrl(video.getThumbnailUrl());
        dto.setVideoProvider(video.getVideoProvider());
        dto.setVideoId(video.getVideoId());
        dto.setCategoryId(video.getCategory().getId());
        dto.setCategoryName(video.getCategory().getName());
        dto.setDurationMinutes(video.getDurationMinutes());
        dto.setViewsCount(video.getViewsCount());
        dto.setIsPremium(video.getIsPremium());
        dto.setIsActive(video.getIsActive());
        dto.setCreatedAt(video.getCreatedAt());
        dto.setUpdatedAt(video.getUpdatedAt());
        return VideoDTO.fromEntity(video);
    }
}