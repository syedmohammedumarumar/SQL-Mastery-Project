package com.placementhub.modules.experience.dto;

import java.time.LocalDateTime;

public class InterviewExperienceDto {

    private Long id;
    private String studentName;
    private String companyName;
    private String role;
    private Double packageOffered;
    private String difficulty;
    private String overallResult;
    private String summary;
    private String roundDetailsJson;
    private boolean approved;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;

    public InterviewExperienceDto() {
    }

    public InterviewExperienceDto(Long id, String studentName, String companyName, String role, Double packageOffered,
                                  String difficulty, String overallResult, String summary, String roundDetailsJson,
                                  boolean approved, LocalDateTime createdAt, LocalDateTime updatedAt) {
        this.id = id;
        this.studentName = studentName;
        this.companyName = companyName;
        this.role = role;
        this.packageOffered = packageOffered;
        this.difficulty = difficulty;
        this.overallResult = overallResult;
        this.summary = summary;
        this.roundDetailsJson = roundDetailsJson;
        this.approved = approved;
        this.createdAt = createdAt;
        this.updatedAt = updatedAt;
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

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }

    public LocalDateTime getUpdatedAt() {
        return updatedAt;
    }

    public void setUpdatedAt(LocalDateTime updatedAt) {
        this.updatedAt = updatedAt;
    }

    public static InterviewExperienceDtoBuilder builder() {
        return new InterviewExperienceDtoBuilder();
    }

    public static class InterviewExperienceDtoBuilder {
        private Long id;
        private String studentName;
        private String companyName;
        private String role;
        private Double packageOffered;
        private String difficulty;
        private String overallResult;
        private String summary;
        private String roundDetailsJson;
        private boolean approved;
        private LocalDateTime createdAt;
        private LocalDateTime updatedAt;

        InterviewExperienceDtoBuilder() {
        }

        public InterviewExperienceDtoBuilder id(Long id) {
            this.id = id;
            return this;
        }

        public InterviewExperienceDtoBuilder studentName(String studentName) {
            this.studentName = studentName;
            return this;
        }

        public InterviewExperienceDtoBuilder companyName(String companyName) {
            this.companyName = companyName;
            return this;
        }

        public InterviewExperienceDtoBuilder role(String role) {
            this.role = role;
            return this;
        }

        public InterviewExperienceDtoBuilder packageOffered(Double packageOffered) {
            this.packageOffered = packageOffered;
            return this;
        }

        public InterviewExperienceDtoBuilder difficulty(String difficulty) {
            this.difficulty = difficulty;
            return this;
        }

        public InterviewExperienceDtoBuilder overallResult(String overallResult) {
            this.overallResult = overallResult;
            return this;
        }

        public InterviewExperienceDtoBuilder summary(String summary) {
            this.summary = summary;
            return this;
        }

        public InterviewExperienceDtoBuilder roundDetailsJson(String roundDetailsJson) {
            this.roundDetailsJson = roundDetailsJson;
            return this;
        }

        public InterviewExperienceDtoBuilder approved(boolean approved) {
            this.approved = approved;
            return this;
        }

        public InterviewExperienceDtoBuilder createdAt(LocalDateTime createdAt) {
            this.createdAt = createdAt;
            return this;
        }

        public InterviewExperienceDtoBuilder updatedAt(LocalDateTime updatedAt) {
            this.updatedAt = updatedAt;
            return this;
        }

        public InterviewExperienceDto build() {
            return new InterviewExperienceDto(id, studentName, companyName, role, packageOffered, difficulty, overallResult, summary, roundDetailsJson, approved, createdAt, updatedAt);
        }
    }
}
