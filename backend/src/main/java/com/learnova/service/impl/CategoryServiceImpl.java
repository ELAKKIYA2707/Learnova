
package com.learnova.service.impl;

import com.learnova.entity.Category;
import com.learnova.repository.CategoryRepository;
import com.learnova.repository.CourseRepository;
import com.learnova.service.CategoryService;

import lombok.RequiredArgsConstructor;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional
public class CategoryServiceImpl implements CategoryService {

    private final CategoryRepository categoryRepository;
    private final CourseRepository courseRepository;

    @Override
    public Category createCategory(Category category) {

        validateCategory(category);

        if (categoryRepository.existsByNameIgnoreCase(
                category.getName().trim())) {

            throw new IllegalArgumentException(
                    "Category already exists");
        }

        category.setName(category.getName().trim());

        return categoryRepository.save(category);
    }

    @Override
    @Transactional(readOnly = true)
    public List<Category> getAllCategories() {

        return categoryRepository.findAll();
    }

    @Override
    @Transactional(readOnly = true)
    public Category getCategoryById(Long id) {

        return categoryRepository.findById(id)
                .orElseThrow(() ->
                        new IllegalArgumentException(
                                "Category not found"));
    }

    @Override
    public Category updateCategory(
            Long id,
            Category updatedCategory) {

        validateCategory(updatedCategory);

        Category category = getCategoryById(id);

        String newName = updatedCategory.getName().trim();

        if (!category.getName().equalsIgnoreCase(newName)
                && categoryRepository.existsByNameIgnoreCase(newName)) {

            throw new IllegalArgumentException(
                    "Category name already exists");
        }

        category.setName(newName);
        category.setDescription(
                updatedCategory.getDescription());

        return categoryRepository.save(category);
    }

    @Override
    public void deleteCategory(Long id) {

        Category category = getCategoryById(id);

        if (courseRepository.existsByCategoryId(id)) {

            throw new IllegalArgumentException(
                    "Cannot delete this category because courses are assigned to it");
        }

        categoryRepository.delete(category);
    }

    private void validateCategory(Category category) {

        if (category.getName() == null
                || category.getName().isBlank()) {

            throw new IllegalArgumentException(
                    "Category name is required");
        }

        if (category.getName().trim().length() > 100) {

            throw new IllegalArgumentException(
                    "Category name cannot exceed 100 characters");
        }

        if (category.getDescription() != null
                && category.getDescription().length() > 500) {

            throw new IllegalArgumentException(
                    "Category description cannot exceed 500 characters");
        }
    }
}
