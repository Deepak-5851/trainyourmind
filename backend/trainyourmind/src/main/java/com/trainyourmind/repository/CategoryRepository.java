// backend/src/main/java/com/trainyourmind/repository/CategoryRepository.java

package com.trainyourmind.repository;

import com.trainyourmind.model.Category;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.util.Optional;

@Repository
public interface CategoryRepository extends JpaRepository<Category, Long> {

    // Find root categories (no parent)
    List<Category> findByParentIsNull();

    // Find by parent ID
    List<Category> findByParentId(Long parentId);

    // Find by parent ID with pagination
    Page<Category> findByParentId(Long parentId, Pageable pageable);

    // Find active categories
    List<Category> findByIsActiveTrue();

    // Find by name (case insensitive)
    Optional<Category> findByNameIgnoreCase(String name);

    // Search categories by name or description
    @Query("SELECT c FROM Category c WHERE " +
            "LOWER(c.name) LIKE LOWER(CONCAT('%', :keyword, '%')) OR " +
            "LOWER(c.description) LIKE LOWER(CONCAT('%', :keyword, '%'))")
    List<Category> search(@Param("keyword") String keyword);

    // Count subcategories
    @Query("SELECT COUNT(c) FROM Category c WHERE c.parent.id = :parentId")
    long countSubcategories(@Param("parentId") Long parentId);

    // Check if category has any content
    @Query("SELECT CASE WHEN (COUNT(sm) > 0 OR COUNT(v) > 0 OR COUNT(q) > 0 OR COUNT(mt) > 0) THEN true ELSE false END " +
            "FROM Category c " +
            "LEFT JOIN c.studyMaterials sm " +
            "LEFT JOIN c.videos v " +
            "LEFT JOIN c.questions q " +
            "LEFT JOIN c.mockTests mt " +
            "WHERE c.id = :categoryId")
    boolean hasContent(@Param("categoryId") Long categoryId);

    // Find all descendant categories (recursive query using native SQL for MySQL)
    @Query(value = "WITH RECURSIVE category_path AS (" +
            "SELECT id, name, parent_id, 0 as level " +
            "FROM categories WHERE id = :rootId " +
            "UNION ALL " +
            "SELECT c.id, c.name, c.parent_id, cp.level + 1 " +
            "FROM categories c " +
            "INNER JOIN category_path cp ON c.parent_id = cp.id" +
            ") SELECT id FROM category_path", nativeQuery = true)
    List<Long> findAllDescendantIds(@Param("rootId") Long rootId);

    // Get category hierarchy with level
    @Query(value = "WITH RECURSIVE category_tree AS (" +
            "SELECT id, name, parent_id, 0 as level, name as path " +
            "FROM categories WHERE parent_id IS NULL " +
            "UNION ALL " +
            "SELECT c.id, c.name, c.parent_id, ct.level + 1, CONCAT(ct.path, ' > ', c.name) " +
            "FROM categories c " +
            "INNER JOIN category_tree ct ON c.parent_id = ct.id" +
            ") SELECT id, name, parent_id, level, path FROM category_tree ORDER BY path", nativeQuery = true)
    List<Object[]> getCategoryHierarchy();
}