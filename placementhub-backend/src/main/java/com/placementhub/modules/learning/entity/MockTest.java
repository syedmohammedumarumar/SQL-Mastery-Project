package com.placementhub.modules.learning.entity;

import com.placementhub.audit.BaseEntity;
import jakarta.persistence.*;

import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "mock_tests")
public class MockTest extends BaseEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "title", nullable = false)
    private String title;

    @Column(name = "category", nullable = false, length = 50)
    private String category; // Aptitude, Coding, Technical, Verbal

    @Column(name = "duration_minutes", nullable = false)
    private Integer durationMinutes = 30;

    @Column(name = "total_marks", nullable = false)
    private Integer totalMarks = 100;

    @Column(name = "passing_score", nullable = false)
    private Integer passingScore = 60;

    @Column(name = "description", length = 1000)
    private String description;

    @OneToMany(mappedBy = "mockTest", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<MockQuestion> questions = new ArrayList<>();

    public MockTest() {
    }

    public MockTest(Long id, String title, String category, Integer durationMinutes, Integer totalMarks,
                    Integer passingScore, String description, List<MockQuestion> questions) {
        this.id = id;
        this.title = title;
        this.category = category;
        this.durationMinutes = durationMinutes != null ? durationMinutes : 30;
        this.totalMarks = totalMarks != null ? totalMarks : 100;
        this.passingScore = passingScore != null ? passingScore : 60;
        this.description = description;
        if (questions != null) {
            this.questions = questions;
        }
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public String getCategory() {
        return category;
    }

    public void setCategory(String category) {
        this.category = category;
    }

    public Integer getDurationMinutes() {
        return durationMinutes;
    }

    public void setDurationMinutes(Integer durationMinutes) {
        this.durationMinutes = durationMinutes;
    }

    public Integer getTotalMarks() {
        return totalMarks;
    }

    public void setTotalMarks(Integer totalMarks) {
        this.totalMarks = totalMarks;
    }

    public Integer getPassingScore() {
        return passingScore;
    }

    public void setPassingScore(Integer passingScore) {
        this.passingScore = passingScore;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public List<MockQuestion> getQuestions() {
        return questions;
    }

    public void setQuestions(List<MockQuestion> questions) {
        this.questions = questions;
    }

    public static MockTestBuilder builder() {
        return new MockTestBuilder();
    }

    public static class MockTestBuilder {
        private Long id;
        private String title;
        private String category;
        private Integer durationMinutes = 30;
        private Integer totalMarks = 100;
        private Integer passingScore = 60;
        private String description;
        private List<MockQuestion> questions = new ArrayList<>();

        MockTestBuilder() {
        }

        public MockTestBuilder id(Long id) {
            this.id = id;
            return this;
        }

        public MockTestBuilder title(String title) {
            this.title = title;
            return this;
        }

        public MockTestBuilder category(String category) {
            this.category = category;
            return this;
        }

        public MockTestBuilder durationMinutes(Integer durationMinutes) {
            this.durationMinutes = durationMinutes;
            return this;
        }

        public MockTestBuilder totalMarks(Integer totalMarks) {
            this.totalMarks = totalMarks;
            return this;
        }

        public MockTestBuilder passingScore(Integer passingScore) {
            this.passingScore = passingScore;
            return this;
        }

        public MockTestBuilder description(String description) {
            this.description = description;
            return this;
        }

        public MockTestBuilder questions(List<MockQuestion> questions) {
            this.questions = questions;
            return this;
        }

        public MockTest build() {
            return new MockTest(id, title, category, durationMinutes, totalMarks, passingScore, description, questions);
        }
    }
}
