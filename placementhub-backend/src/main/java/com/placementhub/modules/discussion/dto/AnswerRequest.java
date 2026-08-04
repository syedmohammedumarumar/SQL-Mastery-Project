package com.placementhub.modules.discussion.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public class AnswerRequest {

    @NotBlank(message = "Answer content cannot be empty")
    @Size(min = 5, max = 4000, message = "Answer content must be between 5 and 4000 characters")
    private String content;

    public AnswerRequest() {
    }

    public AnswerRequest(String content) {
        this.content = content;
    }

    public String getContent() {
        return content;
    }

    public void setContent(String content) {
        this.content = content;
    }

    public static AnswerRequestBuilder builder() {
        return new AnswerRequestBuilder();
    }

    public static class AnswerRequestBuilder {
        private String content;

        AnswerRequestBuilder() {
        }

        public AnswerRequestBuilder content(String content) {
            this.content = content;
            return this;
        }

        public AnswerRequest build() {
            return new AnswerRequest(content);
        }
    }
}
