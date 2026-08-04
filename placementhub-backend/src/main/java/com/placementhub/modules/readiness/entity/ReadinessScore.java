package com.placementhub.modules.readiness.entity;

import com.placementhub.audit.BaseEntity;
import com.placementhub.modules.student.entity.StudentProfile;
import jakarta.persistence.*;

import java.time.LocalDateTime;

@Entity
@Table(name = "readiness_scores")
public class ReadinessScore extends BaseEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @OneToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "student_profile_id", nullable = false, unique = true)
    private StudentProfile studentProfile;

    @Column(name = "overall_score", nullable = false)
    private double overallScore;

    @Column(name = "cgpa_score", nullable = false)
    private double cgpaScore;

    @Column(name = "mock_test_score", nullable = false)
    private double mockTestScore;

    @Column(name = "coding_score", nullable = false)
    private double codingScore;

    @Column(name = "resume_score", nullable = false)
    private double resumeScore;

    @Column(name = "percentile_rank")
    private double percentileRank;

    @Column(name = "calculated_at", nullable = false)
    private LocalDateTime calculatedAt;

    public ReadinessScore() {
    }

    public ReadinessScore(Long id, StudentProfile studentProfile, double overallScore, double cgpaScore,
                          double mockTestScore, double codingScore, double resumeScore, double percentileRank, LocalDateTime calculatedAt) {
        this.id = id;
        this.studentProfile = studentProfile;
        this.overallScore = overallScore;
        this.cgpaScore = cgpaScore;
        this.mockTestScore = mockTestScore;
        this.codingScore = codingScore;
        this.resumeScore = resumeScore;
        this.percentileRank = percentileRank;
        this.calculatedAt = calculatedAt;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public StudentProfile getStudentProfile() {
        return studentProfile;
    }

    public void setStudentProfile(StudentProfile studentProfile) {
        this.studentProfile = studentProfile;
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

    public static ReadinessScoreBuilder builder() {
        return new ReadinessScoreBuilder();
    }

    public static class ReadinessScoreBuilder {
        private Long id;
        private StudentProfile studentProfile;
        private double overallScore;
        private double cgpaScore;
        private double mockTestScore;
        private double codingScore;
        private double resumeScore;
        private double percentileRank;
        private LocalDateTime calculatedAt;

        ReadinessScoreBuilder() {
        }

        public ReadinessScoreBuilder id(Long id) {
            this.id = id;
            return this;
        }

        public ReadinessScoreBuilder studentProfile(StudentProfile studentProfile) {
            this.studentProfile = studentProfile;
            return this;
        }

        public ReadinessScoreBuilder overallScore(double overallScore) {
            this.overallScore = overallScore;
            return this;
        }

        public ReadinessScoreBuilder cgpaScore(double cgpaScore) {
            this.cgpaScore = cgpaScore;
            return this;
        }

        public ReadinessScoreBuilder mockTestScore(double mockTestScore) {
            this.mockTestScore = mockTestScore;
            return this;
        }

        public ReadinessScoreBuilder codingScore(double codingScore) {
            this.codingScore = codingScore;
            return this;
        }

        public ReadinessScoreBuilder resumeScore(double resumeScore) {
            this.resumeScore = resumeScore;
            return this;
        }

        public ReadinessScoreBuilder percentileRank(double percentileRank) {
            this.percentileRank = percentileRank;
            return this;
        }

        public ReadinessScoreBuilder calculatedAt(LocalDateTime calculatedAt) {
            this.calculatedAt = calculatedAt;
            return this;
        }

        public ReadinessScore build() {
            return new ReadinessScore(id, studentProfile, overallScore, cgpaScore, mockTestScore, codingScore, resumeScore, percentileRank, calculatedAt);
        }
    }
}
