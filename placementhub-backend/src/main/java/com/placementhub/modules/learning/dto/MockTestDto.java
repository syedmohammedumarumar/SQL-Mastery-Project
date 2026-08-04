package com.placementhub.modules.learning.dto;

import java.util.List;

public class MockTestDto {

    private Long id;
    private String title;
    private String category;
    private Integer durationMinutes;
    private Integer totalMarks;
    private Integer passingScore;
    private String description;
    private List<MockQuestionDto> questions;

    public MockTestDto() {
    }

    public MockTestDto(Long id, String title, String category, Integer durationMinutes, Integer totalMarks,
                       Integer passingScore, String description, List<MockQuestionDto> questions) {
        this.id = id;
        this.title = title;
        this.category = category;
        this.durationMinutes = durationMinutes;
        this.totalMarks = totalMarks;
        this.passingScore = passingScore;
        this.description = description;
        this.questions = questions;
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

    public List<MockQuestionDto> getQuestions() {
        return questions;
    }

    public void setQuestions(List<MockQuestionDto> questions) {
        this.questions = questions;
    }

    public static MockTestDtoBuilder builder() {
        return new MockTestDtoBuilder();
    }

    public static class MockTestDtoBuilder {
        private Long id;
        private String title;
        private String category;
        private Integer durationMinutes;
        private Integer totalMarks;
        private Integer passingScore;
        private String description;
        private List<MockQuestionDto> questions;

        MockTestDtoBuilder() {
        }

        public MockTestDtoBuilder id(Long id) {
            this.id = id;
            return this;
        }

        public MockTestDtoBuilder title(String title) {
            this.title = title;
            return this;
        }

        public MockTestDtoBuilder category(String category) {
            this.category = category;
            return this;
        }

        public MockTestDtoBuilder durationMinutes(Integer durationMinutes) {
            this.durationMinutes = durationMinutes;
            return this;
        }

        public MockTestDtoBuilder totalMarks(Integer totalMarks) {
            this.totalMarks = totalMarks;
            return this;
        }

        public MockTestDtoBuilder passingScore(Integer passingScore) {
            this.passingScore = passingScore;
            return this;
        }

        public MockTestDtoBuilder description(String description) {
            this.description = description;
            return this;
        }

        public MockTestDtoBuilder questions(List<MockQuestionDto> questions) {
            this.questions = questions;
            return this;
        }

        public MockTestDto build() {
            return new MockTestDto(id, title, category, durationMinutes, totalMarks, passingScore, description, questions);
        }
    }
}
