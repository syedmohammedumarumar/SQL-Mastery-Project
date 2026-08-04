package com.placementhub.modules.experience.dto;

import jakarta.validation.constraints.NotBlank;

public class InterviewExperienceRequest {

    @NotBlank(message = "Student name is required")
    private String studentName;

    @NotBlank(message = "Company name is required")
    private String companyName;

    @NotBlank(message = "Job role title is required")
    private String role;

    private Double packageOffered;

    private String difficulty = "Medium";

    private String overallResult = "Selected";

    private String summary;

    private String roundDetailsJson;

    public InterviewExperienceRequest() {
    }

    public InterviewExperienceRequest(String studentName, String companyName, String role, Double packageOffered,
                                      String difficulty, String overallResult, String summary, String roundDetailsJson) {
        this.studentName = studentName;
        this.companyName = companyName;
        this.role = role;
        this.packageOffered = packageOffered;
        this.difficulty = difficulty != null ? difficulty : "Medium";
        this.overallResult = overallResult != null ? overallResult : "Selected";
        this.summary = summary;
        this.roundDetailsJson = roundDetailsJson;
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

    public static InterviewExperienceRequestBuilder builder() {
        return new InterviewExperienceRequestBuilder();
    }

    public static class InterviewExperienceRequestBuilder {
        private String studentName;
        private String companyName;
        private String role;
        private Double packageOffered;
        private String difficulty = "Medium";
        private String overallResult = "Selected";
        private String summary;
        private String roundDetailsJson;

        InterviewExperienceRequestBuilder() {
        }

        public InterviewExperienceRequestBuilder studentName(String studentName) {
            this.studentName = studentName;
            return this;
        }

        public InterviewExperienceRequestBuilder companyName(String companyName) {
            this.companyName = companyName;
            return this;
        }

        public InterviewExperienceRequestBuilder role(String role) {
            this.role = role;
            return this;
        }

        public InterviewExperienceRequestBuilder packageOffered(Double packageOffered) {
            this.packageOffered = packageOffered;
            return this;
        }

        public InterviewExperienceRequestBuilder difficulty(String difficulty) {
            this.difficulty = difficulty;
            return this;
        }

        public InterviewExperienceRequestBuilder overallResult(String overallResult) {
            this.overallResult = overallResult;
            return this;
        }

        public InterviewExperienceRequestBuilder summary(String summary) {
            this.summary = summary;
            return this;
        }

        public InterviewExperienceRequestBuilder roundDetailsJson(String roundDetailsJson) {
            this.roundDetailsJson = roundDetailsJson;
            return this;
        }

        public InterviewExperienceRequest build() {
            return new InterviewExperienceRequest(studentName, companyName, role, packageOffered, difficulty, overallResult, summary, roundDetailsJson);
        }
    }
}
