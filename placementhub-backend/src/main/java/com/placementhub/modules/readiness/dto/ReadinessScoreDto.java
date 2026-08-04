package com.placementhub.modules.readiness.dto;

import java.time.LocalDateTime;

public class ReadinessScoreDto {

    private Long studentId;
    private String studentName;
    private String usn;
    private double overallScore;
    private double cgpaScore;
    private double mockTestScore;
    private double codingScore;
    private double resumeScore;
    private double percentileRank;
    private LocalDateTime calculatedAt;

    public ReadinessScoreDto() {
    }

    public ReadinessScoreDto(Long studentId, String studentName, String usn, double overallScore, double cgpaScore,
                            double mockTestScore, double codingScore, double resumeScore, double percentileRank, LocalDateTime calculatedAt) {
        this.studentId = studentId;
        this.studentName = studentName;
        this.usn = usn;
        this.overallScore = overallScore;
        this.cgpaScore = cgpaScore;
        this.mockTestScore = mockTestScore;
        this.codingScore = codingScore;
        this.resumeScore = resumeScore;
        this.percentileRank = percentileRank;
        this.calculatedAt = calculatedAt;
    }

    public Long getStudentId() {
        return studentId;
    }

    public void setStudentId(Long studentId) {
        this.studentId = studentId;
    }

    public String getStudentName() {
        return studentName;
    }

    public void setStudentName(String studentName) {
        this.studentName = studentName;
    }

    public String getUsn() {
        return usn;
    }

    public void setUsn(String usn) {
        this.usn = usn;
    }

    public double getOverallScore() {
        return overallScore;
    }

    public void setOverallScore(double overallScore) {
        this.overallScore = overallScore;
    }

    public double getCgpaScore() {
        return cgpaScore;
    }

    public void setCgpaScore(double cgpaScore) {
        this.cgpaScore = cgpaScore;
    }

    public double getMockTestScore() {
        return mockTestScore;
    }

    public void setMockTestScore(double mockTestScore) {
        this.mockTestScore = mockTestScore;
    }

    public double getCodingScore() {
        return codingScore;
    }

    public void setCodingScore(double codingScore) {
        this.codingScore = codingScore;
    }

    public double getResumeScore() {
        return resumeScore;
    }

    public void setResumeScore(double resumeScore) {
        this.resumeScore = resumeScore;
    }

    public double getPercentileRank() {
        return percentileRank;
    }

    public void setPercentileRank(double percentileRank) {
        this.percentileRank = percentileRank;
    }

    public LocalDateTime getCalculatedAt() {
        return calculatedAt;
    }

    public void setCalculatedAt(LocalDateTime calculatedAt) {
        this.calculatedAt = calculatedAt;
    }

    public static ReadinessScoreDtoBuilder builder() {
        return new ReadinessScoreDtoBuilder();
    }

    public static class ReadinessScoreDtoBuilder {
        private Long studentId;
        private String studentName;
        private String usn;
        private double overallScore;
        private double cgpaScore;
        private double mockTestScore;
        private double codingScore;
        private double resumeScore;
        private double percentileRank;
        private LocalDateTime calculatedAt;

        ReadinessScoreDtoBuilder() {
        }

        public ReadinessScoreDtoBuilder studentId(Long studentId) {
            this.studentId = studentId;
            return this;
        }

        public ReadinessScoreDtoBuilder studentName(String studentName) {
            this.studentName = studentName;
            return this;
        }

        public ReadinessScoreDtoBuilder usn(String usn) {
            this.usn = usn;
            return this;
        }

        public ReadinessScoreDtoBuilder overallScore(double overallScore) {
            this.overallScore = overallScore;
            return this;
        }

        public ReadinessScoreDtoBuilder cgpaScore(double cgpaScore) {
            this.cgpaScore = cgpaScore;
            return this;
        }

        public ReadinessScoreDtoBuilder mockTestScore(double mockTestScore) {
            this.mockTestScore = mockTestScore;
            return this;
        }

        public ReadinessScoreDtoBuilder codingScore(double codingScore) {
            this.codingScore = codingScore;
            return this;
        }

        public ReadinessScoreDtoBuilder resumeScore(double resumeScore) {
            this.resumeScore = resumeScore;
            return this;
        }

        public ReadinessScoreDtoBuilder percentileRank(double percentileRank) {
            this.percentileRank = percentileRank;
            return this;
        }

        public ReadinessScoreDtoBuilder calculatedAt(LocalDateTime calculatedAt) {
            this.calculatedAt = calculatedAt;
            return this;
        }

        public ReadinessScoreDto build() {
            return new ReadinessScoreDto(studentId, studentName, usn, overallScore, cgpaScore, mockTestScore, codingScore, resumeScore, percentileRank, calculatedAt);
        }
    }
}
