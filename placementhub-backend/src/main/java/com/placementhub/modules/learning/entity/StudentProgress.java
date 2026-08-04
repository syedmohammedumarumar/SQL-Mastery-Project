package com.placementhub.modules.learning.entity;

import com.placementhub.audit.BaseEntity;
import com.placementhub.modules.auth.entity.User;
import jakarta.persistence.*;

import java.time.LocalDateTime;

@Entity
@Table(name = "student_progress", uniqueConstraints = {
        @UniqueConstraint(columnNames = {"student_id", "topic_id"})
})
public class StudentProgress extends BaseEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "student_id", nullable = false)
    private User student;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "topic_id", nullable = false)
    private Topic topic;

    @Column(name = "completed", nullable = false)
    private boolean completed = true;

    @Column(name = "completed_at")
    private LocalDateTime completedAt;

    public StudentProgress() {
    }

    public StudentProgress(Long id, User student, Topic topic, boolean completed, LocalDateTime completedAt) {
        this.id = id;
        this.student = student;
        this.topic = topic;
        this.completed = completed;
        this.completedAt = completedAt;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public User getStudent() {
        return student;
    }

    public void setStudent(User student) {
        this.student = student;
    }

    public Topic getTopic() {
        return topic;
    }

    public void setTopic(Topic topic) {
        this.topic = topic;
    }

    public boolean isCompleted() {
        return completed;
    }

    public void setCompleted(boolean completed) {
        this.completed = completed;
    }

    public LocalDateTime getCompletedAt() {
        return completedAt;
    }

    public void setCompletedAt(LocalDateTime completedAt) {
        this.completedAt = completedAt;
    }

    public static StudentProgressBuilder builder() {
        return new StudentProgressBuilder();
    }

    public static class StudentProgressBuilder {
        private Long id;
        private User student;
        private Topic topic;
        private boolean completed = true;
        private LocalDateTime completedAt;

        StudentProgressBuilder() {
        }

        public StudentProgressBuilder id(Long id) {
            this.id = id;
            return this;
        }

        public StudentProgressBuilder student(User student) {
            this.student = student;
            return this;
        }

        public StudentProgressBuilder topic(Topic topic) {
            this.topic = topic;
            return this;
        }

        public StudentProgressBuilder completed(boolean completed) {
            this.completed = completed;
            return this;
        }

        public StudentProgressBuilder completedAt(LocalDateTime completedAt) {
            this.completedAt = completedAt;
            return this;
        }

        public StudentProgress build() {
            return new StudentProgress(id, student, topic, completed, completedAt);
        }
    }
}
