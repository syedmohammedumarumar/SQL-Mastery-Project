package com.placementhub.modules.discussion.dto;

import java.time.LocalDateTime;
import java.util.List;

public class QuestionDto {

    private Long id;
    private String title;
    private String content;
    private String category;
    private Integer upvotesCount;
    private Long authorId;
    private String authorName;
    private boolean upvotedByCurrentUser;
    private List<AnswerDto> answers;
    private LocalDateTime createdAt;

    public QuestionDto() {
    }

    public QuestionDto(Long id, String title, String content, String category, Integer upvotesCount, Long authorId,
                       String authorName, boolean upvotedByCurrentUser, List<AnswerDto> answers, LocalDateTime createdAt) {
        this.id = id;
        this.title = title;
        this.content = content;
        this.category = category;
        this.upvotesCount = upvotesCount;
        this.authorId = authorId;
        this.authorName = authorName;
        this.upvotedByCurrentUser = upvotedByCurrentUser;
        this.answers = answers;
        this.createdAt = createdAt;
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

    public boolean isUpvotedByCurrentUser() {
        return upvotedByCurrentUser;
    }

    public void setUpvotedByCurrentUser(boolean upvotedByCurrentUser) {
        this.upvotedByCurrentUser = upvotedByCurrentUser;
    }

    public List<AnswerDto> getAnswers() {
        return answers;
    }

    public void setAnswers(List<AnswerDto> answers) {
        this.answers = answers;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }

    public static QuestionDtoBuilder builder() {
        return new QuestionDtoBuilder();
    }

    public static class QuestionDtoBuilder {
        private Long id;
        private String title;
        private String content;
        private String category;
        private Integer upvotesCount;
        private Long authorId;
        private String authorName;
        private boolean upvotedByCurrentUser;
        private List<AnswerDto> answers;
        private LocalDateTime createdAt;

        QuestionDtoBuilder() {
        }

        public QuestionDtoBuilder id(Long id) {
            this.id = id;
            return this;
        }

        public QuestionDtoBuilder title(String title) {
            this.title = title;
            return this;
        }

        public QuestionDtoBuilder content(String content) {
            this.content = content;
            return this;
        }

        public QuestionDtoBuilder category(String category) {
            this.category = category;
            return this;
        }

        public QuestionDtoBuilder upvotesCount(Integer upvotesCount) {
            this.upvotesCount = upvotesCount;
            return this;
        }

        public QuestionDtoBuilder authorId(Long authorId) {
            this.authorId = authorId;
            return this;
        }

        public QuestionDtoBuilder authorName(String authorName) {
            this.authorName = authorName;
            return this;
        }

        public QuestionDtoBuilder upvotedByCurrentUser(boolean upvotedByCurrentUser) {
            this.upvotedByCurrentUser = upvotedByCurrentUser;
            return this;
        }

        public QuestionDtoBuilder answers(List<AnswerDto> answers) {
            this.answers = answers;
            return this;
        }

        public QuestionDtoBuilder createdAt(LocalDateTime createdAt) {
            this.createdAt = createdAt;
            return this;
        }

        public QuestionDto build() {
            return new QuestionDto(id, title, content, category, upvotesCount, authorId, authorName, upvotedByCurrentUser, answers, createdAt);
        }
    }
}
