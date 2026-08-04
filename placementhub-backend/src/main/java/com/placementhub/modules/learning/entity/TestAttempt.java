package com.placementhub.modules.learning.entity;

import com.placementhub.audit.BaseEntity;
import com.placementhub.modules.auth.entity.User;
import jakarta.persistence.*;

import java.time.LocalDateTime;

@Entity
@Table(name = "test_attempts")
public class TestAttempt extends BaseEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "student_id", nullable = false)
    private User student;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "mock_test_id", nullable = false)
    private MockTest mockTest;

    @Column(name = "score", nullable = false)
    private Integer score;

    @Column(name = "total_marks", nullable = false)
    private Integer totalMarks;

    @Column(name = "passed", nullable = false)
    private boolean passed;

    @Column(name = "attempt_date", nullable = false)
    private LocalDateTime attemptDate;

    public TestAttempt() {
    }

    public TestAttempt(Long id, User student, MockTest mockTest, Integer score, Integer totalMarks, boolean passed, LocalDateTime attemptDate) {
        this.id = id;
        this.student = student;
        this.mockTest = mockTest;
        this.score = score;
        this.totalMarks = totalMarks;
        this.passed = passed;
        this.attemptDate = attemptDate;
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

    public MockTest getMockTest() {
        return mockTest;
    }

    public void setMockTest(MockTest mockTest) {
        this.mockTest = mockTest;
    }

    public Integer getScore() {
        return score;
    }

    public void setScore(Integer score) {
        this.score = score;
    }

    public Integer getTotalMarks() {
        return totalMarks;
    }

    public void setTotalMarks(Integer totalMarks) {
        this.totalMarks = totalMarks;
    }

    public boolean isPassed() {
        return passed;
    }

    public void setPassed(boolean passed) {
        this.passed = passed;
    }

    public LocalDateTime getAttemptDate() {
        return attemptDate;
    }

    public void setAttemptDate(LocalDateTime attemptDate) {
        this.attemptDate = attemptDate;
    }

    public static TestAttemptBuilder builder() {
        return new TestAttemptBuilder();
    }

    public static class TestAttemptBuilder {
        private Long id;
        private User student;
        private MockTest mockTest;
        private Integer score;
        private Integer totalMarks;
        private boolean passed;
        private LocalDateTime attemptDate;

        TestAttemptBuilder() {
        }

        public TestAttemptBuilder id(Long id) {
            this.id = id;
            return this;
        }

        public TestAttemptBuilder student(User student) {
            this.student = student;
            return this;
        }

        public TestAttemptBuilder mockTest(MockTest mockTest) {
            this.mockTest = mockTest;
            return this;
        }

        public TestAttemptBuilder score(Integer score) {
            this.score = score;
            return this;
        }

        public TestAttemptBuilder totalMarks(Integer totalMarks) {
            this.totalMarks = totalMarks;
            return this;
        }

        public TestAttemptBuilder passed(boolean passed) {
            this.passed = passed;
            return this;
        }

        public TestAttemptBuilder attemptDate(LocalDateTime attemptDate) {
            this.attemptDate = attemptDate;
            return this;
        }

        public TestAttempt build() {
            return new TestAttempt(id, student, mockTest, score, totalMarks, passed, attemptDate);
        }
    }
}
