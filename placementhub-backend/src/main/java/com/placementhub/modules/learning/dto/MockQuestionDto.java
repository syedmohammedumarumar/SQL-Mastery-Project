package com.placementhub.modules.learning.dto;

public class MockQuestionDto {

    private Long id;
    private String questionText;
    private String optionA;
    private String optionB;
    private String optionC;
    private String optionD;
    private String explanation;
    private Integer marks;

    public MockQuestionDto() {
    }

    public MockQuestionDto(Long id, String questionText, String optionA, String optionB, String optionC, String optionD, String explanation, Integer marks) {
        this.id = id;
        this.questionText = questionText;
        this.optionA = optionA;
        this.optionB = optionB;
        this.optionC = optionC;
        this.optionD = optionD;
        this.explanation = explanation;
        this.marks = marks;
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

    public static MockQuestionDtoBuilder builder() {
        return new MockQuestionDtoBuilder();
    }

    public static class MockQuestionDtoBuilder {
        private Long id;
        private String questionText;
        private String optionA;
        private String optionB;
        private String optionC;
        private String optionD;
        private String explanation;
        private Integer marks;

        MockQuestionDtoBuilder() {
        }

        public MockQuestionDtoBuilder id(Long id) {
            this.id = id;
            return this;
        }

        public MockQuestionDtoBuilder questionText(String questionText) {
            this.questionText = questionText;
            return this;
        }

        public MockQuestionDtoBuilder optionA(String optionA) {
            this.optionA = optionA;
            return this;
        }

        public MockQuestionDtoBuilder optionB(String optionB) {
            this.optionB = optionB;
            return this;
        }

        public MockQuestionDtoBuilder optionC(String optionC) {
            this.optionC = optionC;
            return this;
        }

        public MockQuestionDtoBuilder optionD(String optionD) {
            this.optionD = optionD;
            return this;
        }

        public MockQuestionDtoBuilder explanation(String explanation) {
            this.explanation = explanation;
            return this;
        }

        public MockQuestionDtoBuilder marks(Integer marks) {
            this.marks = marks;
            return this;
        }

        public MockQuestionDto build() {
            return new MockQuestionDto(id, questionText, optionA, optionB, optionC, optionD, explanation, marks);
        }
    }
}
