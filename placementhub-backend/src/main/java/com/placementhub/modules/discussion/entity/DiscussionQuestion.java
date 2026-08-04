package com.placementhub.modules.discussion.entity;

import com.placementhub.audit.BaseEntity;
import com.placementhub.modules.auth.entity.User;
import jakarta.persistence.*;

import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "discussion_questions")
public class DiscussionQuestion extends BaseEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "title", nullable = false)
    private String title;

    @Column(name = "content", nullable = false, length = 4000)
    private String content;

    @Column(name = "category", nullable = false, length = 50)
    private String category; // Interview Prep, Resume Review, Technical, General

    @Column(name = "upvotes_count", nullable = false)
    private Integer upvotesCount = 0;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "author_id", nullable = false)
    private User author;

    @OneToMany(mappedBy = "question", cascade = CascadeType.ALL, orphanRemoval = true)
    @OrderBy("createdAt ASC")
    private List<DiscussionAnswer> answers = new ArrayList<>();

    public DiscussionQuestion() {
    }

    public DiscussionQuestion(Long id, String title, String content, String category, Integer upvotesCount, User author, List<DiscussionAnswer> answers) {
        this.id = id;
        this.title = title;
        this.content = content;
        this.category = category;
        this.upvotesCount = upvotesCount != null ? upvotesCount : 0;
        this.author = author;
        if (answers != null) {
            this.answers = answers;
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

    public User getAuthor() {
        return author;
    }

    public void setAuthor(User author) {
        this.author = author;
    }

    public List<DiscussionAnswer> getAnswers() {
        return answers;
    }

    public void setAnswers(List<DiscussionAnswer> answers) {
        this.answers = answers;
    }

    public static DiscussionQuestionBuilder builder() {
        return new DiscussionQuestionBuilder();
    }

    public static class DiscussionQuestionBuilder {
        private Long id;
        private String title;
        private String content;
        private String category;
        private Integer upvotesCount = 0;
        private User author;
        private List<DiscussionAnswer> answers = new ArrayList<>();

        DiscussionQuestionBuilder() {
        }

        public DiscussionQuestionBuilder id(Long id) {
            this.id = id;
            return this;
        }

        public DiscussionQuestionBuilder title(String title) {
            this.title = title;
            return this;
        }

        public DiscussionQuestionBuilder content(String content) {
            this.content = content;
            return this;
        }

        public DiscussionQuestionBuilder category(String category) {
            this.category = category;
            return this;
        }

        public DiscussionQuestionBuilder upvotesCount(Integer upvotesCount) {
            this.upvotesCount = upvotesCount;
            return this;
        }

        public DiscussionQuestionBuilder author(User author) {
            this.author = author;
            return this;
        }

        public DiscussionQuestionBuilder answers(List<DiscussionAnswer> answers) {
            this.answers = answers;
            return this;
        }

        public DiscussionQuestion build() {
            return new DiscussionQuestion(id, title, content, category, upvotesCount, author, answers);
        }
    }
}
