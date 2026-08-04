package com.placementhub.modules.learning.dto;

import java.time.LocalDateTime;

public class TestResultDto {

    private Long attemptId;
    private Long mockTestId;
    private String testTitle;
    private int score;
    private int totalMarks;
    private boolean passed;
    private double percentage;
    private LocalDateTime attemptDate;

    public TestResultDto() {
    }

    public TestResultDto(Long attemptId, Long mockTestId, String testTitle, int score, int totalMarks, boolean passed, double percentage, LocalDateTime attemptDate) {
        this.attemptId = attemptId;
        this.mockTestId = mockTestId;
        this.testTitle = testTitle;
        this.score = score;
        this.totalMarks = totalMarks;
        this.passed = passed;
        this.percentage = percentage;
        this.attemptDate = attemptDate;
    }

    public Long getAttemptId() {
        return attemptId;
    }

    public void setAttemptId(Long attemptId) {
        this.attemptId = attemptId;
    }

    public Long getMockTestId() {
        return mockTestId;
    }

    public void setMockTestId(Long mockTestId) {
        this.mockTestId = mockTestId;
    }

    public String getTestTitle() {
        return testTitle;
    }

    public void setTestTitle(String testTitle) {
        this.testTitle = testTitle;
    }

    public int getScore() {
        return score;
    }

    public void setScore(int score) {
        this.score = score;
    }

    public int getTotalMarks() {
        return totalMarks;
    }

    public void setTotalMarks(int totalMarks) {
        this.totalMarks = totalMarks;
    }

    public boolean isPassed() {
        return passed;
    }

    public void setPassed(boolean passed) {
        this.passed = passed;
    }

    public double getPercentage() {
        return percentage;
    }

    public void setPercentage(double percentage) {
        this.percentage = percentage;
    }

    public LocalDateTime getAttemptDate() {
        return attemptDate;
    }

    public void setAttemptDate(LocalDateTime attemptDate) {
        this.attemptDate = attemptDate;
    }

    public static TestResultDtoBuilder builder() {
        return new TestResultDtoBuilder();
    }

    public static class TestResultDtoBuilder {
        private Long attemptId;
        private Long mockTestId;
        private String testTitle;
        private int score;
        private int totalMarks;
        private boolean passed;
        private double percentage;
        private LocalDateTime attemptDate;

        TestResultDtoBuilder() {
        }

        public TestResultDtoBuilder attemptId(Long attemptId) {
            this.attemptId = attemptId;
            return this;
        }

        public TestResultDtoBuilder mockTestId(Long mockTestId) {
            this.mockTestId = mockTestId;
            return this;
        }

        public TestResultDtoBuilder testTitle(String testTitle) {
            this.testTitle = testTitle;
            return this;
        }

        public TestResultDtoBuilder score(int score) {
            this.score = score;
            return this;
        }

        public TestResultDtoBuilder totalMarks(int totalMarks) {
            this.totalMarks = totalMarks;
            return this;
        }

        public TestResultDtoBuilder passed(boolean passed) {
            this.passed = passed;
            return this;
        }

        public TestResultDtoBuilder percentage(double percentage) {
            this.percentage = percentage;
            return this;
        }

        public TestResultDtoBuilder attemptDate(LocalDateTime attemptDate) {
            this.attemptDate = attemptDate;
            return this;
        }

        public TestResultDto build() {
            return new TestResultDto(attemptId, mockTestId, testTitle, score, totalMarks, passed, percentage, attemptDate);
        }
    }
}
