package com.placementhub.modules.experience.entity;

import com.placementhub.audit.BaseEntity;
import jakarta.persistence.*;

@Entity
@Table(name = "interview_experiences")
public class InterviewExperience extends BaseEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "student_name", nullable = false)
    private String studentName;

    @Column(name = "company_name", nullable = false)
    private String companyName;

    @Column(name = "role", nullable = false)
    private String role;

    @Column(name = "package_offered")
    private Double packageOffered;

    @Column(name = "difficulty", nullable = false, length = 30)
    private String difficulty = "Medium"; // Easy, Medium, Hard

    @Column(name = "overall_result", nullable = false, length = 30)
    private String overallResult = "Selected"; // Selected, Rejected, Pending

    @Column(name = "summary", length = 2000)
    private String summary;

    @Column(name = "round_details_json", length = 4000)
    private String roundDetailsJson;

    @Column(name = "approved", nullable = false)
    private boolean approved = true;

    public InterviewExperience() {
    }

    public InterviewExperience(Long id, String studentName, String companyName, String role, Double packageOffered,
                               String difficulty, String overallResult, String summary, String roundDetailsJson, boolean approved) {
        this.id = id;
        this.studentName = studentName;
        this.companyName = companyName;
        this.role = role;
        this.packageOffered = packageOffered;
        this.difficulty = difficulty != null ? difficulty : "Medium";
        this.overallResult = overallResult != null ? overallResult : "Selected";
        this.summary = summary;
        this.roundDetailsJson = roundDetailsJson;
        this.approved = approved;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getStudentName() {
        return studentName;
    }

    public void setStudentName(String studentName) {
        this.studentName = studentName;
    }

    public String getCompanyName() {
        return companyName;
    }

    public void setCompanyName(String companyName) {
        this.companyName = companyName;
    }

    public String getRole() {
        return role;
    }

    public void setRole(String role) {
        this.role = role;
    }

    public Double getPackageOffered() {
        return packageOffered;
    }

    public void setPackageOffered(Double packageOffered) {
        this.packageOffered = packageOffered;
    }

    public String getDifficulty() {
        return difficulty;
    }

    public void setDifficulty(String difficulty) {
        this.difficulty = difficulty;
    }

    public String getOverallResult() {
        return overallResult;
    }

    public void setOverallResult(String overallResult) {
        this.overallResult = overallResult;
    }

    public String getSummary() {
        return summary;
    }

    public void setSummary(String summary) {
        this.summary = summary;
    }

    public String getRoundDetailsJson() {
        return roundDetailsJson;
    }

    public void setRoundDetailsJson(String roundDetailsJson) {
        this.roundDetailsJson = roundDetailsJson;
    }

    public boolean isApproved() {
        return approved;
    }

    public void setApproved(boolean approved) {
        this.approved = approved;
    }

    public static InterviewExperienceBuilder builder() {
        return new InterviewExperienceBuilder();
    }

    public static class InterviewExperienceBuilder {
        private Long id;
        private String studentName;
        private String companyName;
        private String role;
        private Double packageOffered;
        private String difficulty = "Medium";
        private String overallResult = "Selected";
        private String summary;
        private String roundDetailsJson;
        private boolean approved = true;

        InterviewExperienceBuilder() {
        }

        public InterviewExperienceBuilder id(Long id) {
            this.id = id;
            return this;
        }

        public InterviewExperienceBuilder studentName(String studentName) {
            this.studentName = studentName;
            return this;
        }

        public InterviewExperienceBuilder companyName(String companyName) {
            this.companyName = companyName;
            return this;
        }

        public InterviewExperienceBuilder role(String role) {
            this.role = role;
            return this;
        }

        public InterviewExperienceBuilder packageOffered(Double packageOffered) {
            this.packageOffered = packageOffered;
            return this;
        }

        public InterviewExperienceBuilder difficulty(String difficulty) {
            this.difficulty = difficulty;
            return this;
        }

        public InterviewExperienceBuilder overallResult(String overallResult) {
            this.overallResult = overallResult;
            return this;
        }

        public InterviewExperienceBuilder summary(String summary) {
            this.summary = summary;
            return this;
        }

        public InterviewExperienceBuilder roundDetailsJson(String roundDetailsJson) {
            this.roundDetailsJson = roundDetailsJson;
            return this;
        }

        public InterviewExperienceBuilder approved(boolean approved) {
            this.approved = approved;
            return this;
        }

        public InterviewExperience build() {
            return new InterviewExperience(id, studentName, companyName, role, packageOffered, difficulty, overallResult, summary, roundDetailsJson, approved);
        }
    }
}
