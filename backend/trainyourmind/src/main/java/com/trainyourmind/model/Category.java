// backend/src/main/java/com/trainyourmind/model/Category.java

package com.trainyourmind.model;

import jakarta.persistence.*;
import com.fasterxml.jackson.annotation.JsonIgnore;
import com.fasterxml.jackson.annotation.JsonManagedReference;
import com.fasterxml.jackson.annotation.JsonBackReference;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "categories")
public class Category {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 100)
    private String name;

    @Column(columnDefinition = "TEXT")
    private String description;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "parent_id")
    @JsonBackReference
    private Category parent;

    @OneToMany(mappedBy = "parent", cascade = CascadeType.ALL, fetch = FetchType.LAZY)
    @JsonManagedReference
    private List<Category> subcategories = new ArrayList<>();

    @Column(name = "display_order")
    private Integer displayOrder = 0;

    @Column(name = "is_active")
    private Boolean isActive = true;

    @Column(name = "created_at")
    private LocalDateTime createdAt;

    @Column(name = "updated_at")
    private LocalDateTime updatedAt;

    @OneToMany(mappedBy = "category", fetch = FetchType.LAZY)
    @JsonIgnore
    private List<StudyMaterial> studyMaterials = new ArrayList<>();

    @OneToMany(mappedBy = "category", fetch = FetchType.LAZY)
    @JsonIgnore
    private List<Video> videos = new ArrayList<>();

    @OneToMany(mappedBy = "category", fetch = FetchType.LAZY)
    @JsonIgnore
    private List<Question> questions = new ArrayList<>();

    @OneToMany(mappedBy = "category", fetch = FetchType.LAZY)
    @JsonIgnore
    private List<MockTest> mockTests = new ArrayList<>();

    // Default constructor
    public Category() {
        this.subcategories = new ArrayList<>();
        this.studyMaterials = new ArrayList<>();
        this.videos = new ArrayList<>();
        this.questions = new ArrayList<>();
        this.mockTests = new ArrayList<>();
    }

    // Constructor with ID
    public Category(Long id) {
        this.id = id;
        this.subcategories = new ArrayList<>();
        this.studyMaterials = new ArrayList<>();
        this.videos = new ArrayList<>();
        this.questions = new ArrayList<>();
        this.mockTests = new ArrayList<>();
    }

    // Getters and Setters
    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public Category getParent() {
        return parent;
    }

    public void setParent(Category parent) {
        this.parent = parent;
    }

    public List<Category> getSubcategories() {
        return subcategories;
    }

    public void setSubcategories(List<Category> subcategories) {
        this.subcategories = subcategories;
    }

    public Integer getDisplayOrder() {
        return displayOrder;
    }

    public void setDisplayOrder(Integer displayOrder) {
        this.displayOrder = displayOrder;
    }

    public Boolean getIsActive() {
        return isActive;
    }

    public void setIsActive(Boolean isActive) {
        this.isActive = isActive;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }

    public LocalDateTime getUpdatedAt() {
        return updatedAt;
    }

    public void setUpdatedAt(LocalDateTime updatedAt) {
        this.updatedAt = updatedAt;
    }

    public List<StudyMaterial> getStudyMaterials() {
        return studyMaterials;
    }

    public void setStudyMaterials(List<StudyMaterial> studyMaterials) {
        this.studyMaterials = studyMaterials;
    }

    public List<Video> getVideos() {
        return videos;
    }

    public void setVideos(List<Video> videos) {
        this.videos = videos;
    }

    public List<Question> getQuestions() {
        return questions;
    }

    public void setQuestions(List<Question> questions) {
        this.questions = questions;
    }

    public List<MockTest> getMockTests() {
        return mockTests;
    }

    public void setMockTests(List<MockTest> mockTests) {
        this.mockTests = mockTests;
    }

    @PrePersist
    protected void onCreate() {
        createdAt = LocalDateTime.now();
        updatedAt = LocalDateTime.now();
    }

    @PreUpdate
    protected void onUpdate() {
        updatedAt = LocalDateTime.now();
    }

    // Helper method to add subcategory
    public void addSubcategory(Category subcategory) {
        subcategories.add(subcategory);
        subcategory.setParent(this);
    }

    // Helper method to remove subcategory
    public void removeSubcategory(Category subcategory) {
        subcategories.remove(subcategory);
        subcategory.setParent(null);
    }

    // Helper method to get full path
    public String getFullPath() {
        if (parent == null) {
            return name;
        }
        return parent.getFullPath() + " > " + name;
    }

    // Helper method to get depth level
    public int getLevel() {
        if (parent == null) {
            return 0;
        }
        return parent.getLevel() + 1;
    }

    // Helper method to check if category has children
    public boolean hasChildren() {
        return subcategories != null && !subcategories.isEmpty();
    }

    // Helper method to check if category has content
    public boolean hasContent() {
        return (studyMaterials != null && !studyMaterials.isEmpty()) ||
                (videos != null && !videos.isEmpty()) ||
                (questions != null && !questions.isEmpty()) ||
                (mockTests != null && !mockTests.isEmpty());
    }

    // Helper method to get total content count
    public long getTotalContentCount() {
        long count = 0;
        count += studyMaterials != null ? studyMaterials.size() : 0;
        count += videos != null ? videos.size() : 0;
        count += questions != null ? questions.size() : 0;
        count += mockTests != null ? mockTests.size() : 0;
        return count;
    }

    // Helper method to activate/deactivate with children
    public void setActiveWithChildren(boolean active) {
        this.isActive = active;
        if (subcategories != null) {
            for (Category subcategory : subcategories) {
                subcategory.setActiveWithChildren(active);
            }
        }
    }
}