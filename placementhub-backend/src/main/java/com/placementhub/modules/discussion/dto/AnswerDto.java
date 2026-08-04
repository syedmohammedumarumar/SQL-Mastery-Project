package com.placementhub.modules.discussion.dto;

import java.time.LocalDateTime;

public class AnswerDto {

    private Long id;
    private String content;
    private Integer upvotesCount;
    private Long authorId;
    private String authorName;
    private LocalDateTime createdAt;

    public AnswerDto() {
    }

    public AnswerDto(Long id, String content, Integer upvotesCount, Long authorId, String authorName, LocalDateTime createdAt) {
        this.id = id;
        this.content = content;
        this.upvotesCount = upvotesCount;
        this.authorId = authorId;
        this.authorName = authorName;
        this.createdAt = createdAt;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getContent() {
        return content;
    }

    public void setContent(String content) {
        this.content = content;
    }

    public Integer getUpvotesCount() {
        return upvotesCount;
    }

    public void setUpvotesCount(Integer upvotesCount) {
        this.upvotesCount = upvotesCount;
    }

    public Long getAuthorId() {
        return authorId;
    }

    public void setAuthorId(Long authorId) {
        this.authorId = authorId;
    }

    public String getAuthorName() {
        return authorName;
    }

    public void setAuthorName(String authorName) {
        this.authorName = authorName;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }

    public static AnswerDtoBuilder builder() {
        return new AnswerDtoBuilder();
    }

    public static class AnswerDtoBuilder {
        private Long id;
        private String content;
        private Integer upvotesCount;
        private Long authorId;
        private String authorName;
        private LocalDateTime createdAt;

        AnswerDtoBuilder() {
        }

        public AnswerDtoBuilder id(Long id) {
            this.id = id;
            return this;
        }

        public AnswerDtoBuilder content(String content) {
            this.content = content;
            return this;
        }

        public AnswerDtoBuilder upvotesCount(Integer upvotesCount) {
            this.upvotesCount = upvotesCount;
            return this;
        }

        public AnswerDtoBuilder authorId(Long authorId) {
            this.authorId = authorId;
            return this;
        }

        public AnswerDtoBuilder authorName(String authorName) {
            this.authorName = authorName;
            return this;
        }

        public AnswerDtoBuilder createdAt(LocalDateTime createdAt) {
            this.createdAt = createdAt;
            return this;
        }

        public AnswerDto build() {
            return new AnswerDto(id, content, upvotesCount, authorId, authorName, createdAt);
        }
    }
}
