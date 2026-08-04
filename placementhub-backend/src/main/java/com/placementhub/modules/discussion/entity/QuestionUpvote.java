package com.placementhub.modules.discussion.entity;

import com.placementhub.audit.BaseEntity;
import com.placementhub.modules.auth.entity.User;
import jakarta.persistence.*;

@Entity
@Table(name = "question_upvotes", uniqueConstraints = {
        @UniqueConstraint(columnNames = {"user_id", "question_id"})
})
public class QuestionUpvote extends BaseEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "question_id", nullable = false)
    private DiscussionQuestion question;

    public QuestionUpvote() {
    }

    public QuestionUpvote(Long id, User user, DiscussionQuestion question) {
        this.id = id;
        this.user = user;
        this.question = question;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public User getUser() {
        return user;
    }

    public void setUser(User user) {
        this.user = user;
    }

    public DiscussionQuestion getQuestion() {
        return question;
    }

    public void setQuestion(DiscussionQuestion question) {
        this.question = question;
    }

    public static QuestionUpvoteBuilder builder() {
        return new QuestionUpvoteBuilder();
    }

    public static class QuestionUpvoteBuilder {
        private Long id;
        private User user;
        private DiscussionQuestion question;

        QuestionUpvoteBuilder() {
        }

        public QuestionUpvoteBuilder id(Long id) {
            this.id = id;
            return this;
        }

        public QuestionUpvoteBuilder user(User user) {
            this.user = user;
            return this;
        }

        public QuestionUpvoteBuilder question(DiscussionQuestion question) {
            this.question = question;
            return this;
        }

        public QuestionUpvote build() {
            return new QuestionUpvote(id, user, question);
        }
    }
}
