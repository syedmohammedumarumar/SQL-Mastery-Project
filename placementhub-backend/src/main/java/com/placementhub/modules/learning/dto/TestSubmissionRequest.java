package com.placementhub.modules.learning.dto;

import jakarta.validation.constraints.NotEmpty;

import java.util.Map;

public class TestSubmissionRequest {

    @NotEmpty(message = "Answers map must not be empty")
    private Map<Long, String> answers; // Question ID -> Selected Option (A, B, C, D)

    public TestSubmissionRequest() {
    }

    public TestSubmissionRequest(Map<Long, String> answers) {
        this.answers = answers;
    }

    public Map<Long, String> getAnswers() {
        return answers;
    }

    public void setAnswers(Map<Long, String> answers) {
        this.answers = answers;
    }

    public static TestSubmissionRequestBuilder builder() {
        return new TestSubmissionRequestBuilder();
    }

    public static class TestSubmissionRequestBuilder {
        private Map<Long, String> answers;

        TestSubmissionRequestBuilder() {
        }

        public TestSubmissionRequestBuilder answers(Map<Long, String> answers) {
            this.answers = answers;
            return this;
        }

        public TestSubmissionRequest build() {
            return new TestSubmissionRequest(answers);
        }
    }
}
