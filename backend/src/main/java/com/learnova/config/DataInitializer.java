
package com.learnova.config;

import com.learnova.entity.Category;
import com.learnova.repository.CategoryRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import java.util.List;

@Configuration
@RequiredArgsConstructor
public class DataInitializer {

    @Bean
    public CommandLineRunner initializeCategories(
            CategoryRepository categoryRepository) {

        return args -> {

            List<Category> categories = List.of(
                createCategory("Web Development",
                    "Learn frontend and backend web development."),
                createCategory("Programming",
                    "Master programming languages and problem solving."),
                createCategory("Data Science",
                    "Explore data analytics, statistics and data science."),
                createCategory("Artificial Intelligence",
                    "Learn AI, machine learning and deep learning."),
                createCategory("Database",
                    "Understand SQL, database design and management."),
                createCategory("Mobile Development",
                    "Build Android and cross-platform applications."),
                createCategory("Cloud Computing",
                    "Learn cloud platforms and deployment."),
                createCategory("Cybersecurity",
                    "Explore security principles and ethical practices.")
            );

            for (Category category : categories) {
                if (!categoryRepository.existsByNameIgnoreCase(category.getName())) {
                    categoryRepository.save(category);
                }
            }

            System.out.println("Learnova default categories initialized!");
        };
    }

    private Category createCategory(String name, String description) {
        return Category.builder()
                .name(name)
                .description(description)
                .build();
    }
}
