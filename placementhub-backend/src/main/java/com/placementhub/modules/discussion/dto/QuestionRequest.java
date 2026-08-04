package com.placementhub.modules.discussion.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public class QuestionRequest {

    @NotBlank(message = "Title is required")
    @Size(min = 5, max = 255, message = "Title must be between 5 and 255 characters")
    private String title;

    @NotBlank(message = "Content is required")
    @Size(min = 10, max = 4000, message = "Content must be between 10 and 4000 characters")
    private String content;

    @NotBlank(message = "Category is required")
    private String category; // General, Interview Prep, Technical, Resume Review

    public QuestionRequest() {
    }

    public QuestionRequest(String title, String content, String category) {
        this.title = title;
        this.content = content;
        this.category = category;
    }

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public String getContent() {
        return content;
    }

    public void setContent(String content) {
        this.content = content;
    }

    public String getCategory() {
        return category;
    }

    public void setCategory(String category) {
        this.category = category;
    }

    public static QuestionRequestBuilder builder() {
        return new QuestionRequestBuilder();
    }

    public static class QuestionRequestBuilder {
        private String title;
        private String content;
        private String category;

        QuestionRequestBuilder() {
        }

        public QuestionRequestBuilder title(String title) {
            this.title = title;
            return this;
        }

        public QuestionRequestBuilder content(String content) {
            this.content = content;
            return this;
        }

        public QuestionRequestBuilder category(String category) {
            this.category = category;
            return this;
        }

        public QuestionRequest build() {
            return new QuestionRequest(title, content, category);
        }
    }
}
