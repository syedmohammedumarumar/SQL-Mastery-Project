package com.placementhub.modules.discussion.entity;

import com.placementhub.audit.BaseEntity;
import com.placementhub.modules.auth.entity.User;
import jakarta.persistence.*;

@Entity
@Table(name = "discussion_answers")
public class DiscussionAnswer extends BaseEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "content", nullable = false, length = 4000)
    private String content;

    @Column(name = "upvotes_count", nullable = false)
    private Integer upvotesCount = 0;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "author_id", nullable = false)
    private User author;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "question_id", nullable = false)
    private DiscussionQuestion question;

    public DiscussionAnswer() {
    }

    public DiscussionAnswer(Long id, String content, Integer upvotesCount, User author, DiscussionQuestion question) {
        this.id = id;
        this.content = content;
        this.upvotesCount = upvotesCount != null ? upvotesCount : 0;
        this.author = author;
        this.question = question;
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

    public User getAuthor() {
        return author;
    }

    public void setAuthor(User author) {
        this.author = author;
    }

    public DiscussionQuestion getQuestion() {
        return question;
    }

    public void setQuestion(DiscussionQuestion question) {
        this.question = question;
    }

    public static DiscussionAnswerBuilder builder() {
        return new DiscussionAnswerBuilder();
    }

    public static class DiscussionAnswerBuilder {
        private Long id;
        private String content;
        private Integer upvotesCount = 0;
        private User author;
        private DiscussionQuestion question;

        DiscussionAnswerBuilder() {
        }

        public DiscussionAnswerBuilder id(Long id) {
            this.id = id;
            return this;
        }

        public DiscussionAnswerBuilder content(String content) {
            this.content = content;
            return this;
        }

        public DiscussionAnswerBuilder upvotesCount(Integer upvotesCount) {
            this.upvotesCount = upvotesCount;
            return this;
        }

        public DiscussionAnswerBuilder author(User author) {
            this.author = author;
            return this;
        }

        public DiscussionAnswerBuilder question(DiscussionQuestion question) {
            this.question = question;
            return this;
        }

        public DiscussionAnswer build() {
            return new DiscussionAnswer(id, content, upvotesCount, author, question);
        }
    }
}
