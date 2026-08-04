package com.placementhub.modules.learning.entity;

import com.placementhub.audit.BaseEntity;
import jakarta.persistence.*;

@Entity
@Table(name = "mock_questions")
public class MockQuestion extends BaseEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "question_text", nullable = false, length = 2000)
    private String questionText;

    @Column(name = "option_a", nullable = false)
    private String optionA;

    @Column(name = "option_b", nullable = false)
    private String optionB;

    @Column(name = "option_c", nullable = false)
    private String optionC;

    @Column(name = "option_d", nullable = false)
    private String optionD;

    @Column(name = "correct_option", nullable = false, length = 10)
    private String correctOption; // A, B, C, D

    @Column(name = "explanation", length = 2000)
    private String explanation;

    @Column(name = "marks", nullable = false)
    private Integer marks = 1;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "mock_test_id")
    private MockTest mockTest;

    public MockQuestion() {
    }

    public MockQuestion(Long id, String questionText, String optionA, String optionB, String optionC,
                        String optionD, String correctOption, String explanation, Integer marks, MockTest mockTest) {
        this.id = id;
        this.questionText = questionText;
        this.optionA = optionA;
        this.optionB = optionB;
        this.optionC = optionC;
        this.optionD = optionD;
        this.correctOption = correctOption;
        this.explanation = explanation;
        this.marks = marks != null ? marks : 1;
        this.mockTest = mockTest;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getQuestionText() {
        return questionText;
    }

    public void setQuestionText(String questionText) {
        this.questionText = questionText;
    }

    public String getOptionA() {
        return optionA;
    }

    public void setOptionA(String optionA) {
        this.optionA = optionA;
    }

    public String getOptionB() {
        return optionB;
    }

    public void setOptionB(String optionB) {
        this.optionB = optionB;
    }

    public String getOptionC() {
        return optionC;
    }

    public void setOptionC(String optionC) {
        this.optionC = optionC;
    }

    public String getOptionD() {
        return optionD;
    }

    public void setOptionD(String optionD) {
        this.optionD = optionD;
    }

    public String getCorrectOption() {
        return correctOption;
    }

    public void setCorrectOption(String correctOption) {
        this.correctOption = correctOption;
    }

    public String getExplanation() {
        return explanation;
    }

    public void setExplanation(String explanation) {
        this.explanation = explanation;
    }

    public Integer getMarks() {
        return marks;
    }

    public void setMarks(Integer marks) {
        this.marks = marks;
    }

    public MockTest getMockTest() {
        return mockTest;
    }

    public void setMockTest(MockTest mockTest) {
        this.mockTest = mockTest;
    }

    public static MockQuestionBuilder builder() {
        return new MockQuestionBuilder();
    }

    public static class MockQuestionBuilder {
        private Long id;
        private String questionText;
        private String optionA;
        private String optionB;
        private String optionC;
        private String optionD;
        private String correctOption;
        private String explanation;
        private Integer marks = 1;
        private MockTest mockTest;

        MockQuestionBuilder() {
        }

        public MockQuestionBuilder id(Long id) {
            this.id = id;
            return this;
        }

        public MockQuestionBuilder questionText(String questionText) {
            this.questionText = questionText;
            return this;
        }

        public MockQuestionBuilder optionA(String optionA) {
            this.optionA = optionA;
            return this;
        }

        public MockQuestionBuilder optionB(String optionB) {
            this.optionB = optionB;
            return this;
        }

        public MockQuestionBuilder optionC(String optionC) {
            this.optionC = optionC;
            return this;
        }

        public MockQuestionBuilder optionD(String optionD) {
            this.optionD = optionD;
            return this;
        }

        public MockQuestionBuilder correctOption(String correctOption) {
            this.correctOption = correctOption;
            return this;
        }

        public MockQuestionBuilder explanation(String explanation) {
            this.explanation = explanation;
            return this;
        }

        public MockQuestionBuilder marks(Integer marks) {
            this.marks = marks;
            return this;
        }

        public MockQuestionBuilder mockTest(MockTest mockTest) {
            this.mockTest = mockTest;
            return this;
        }

        public MockQuestion build() {
            return new MockQuestion(id, questionText, optionA, optionB, optionC, optionD, correctOption, explanation, marks, mockTest);
        }
    }
}
