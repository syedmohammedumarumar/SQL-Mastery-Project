package com.placementhub.modules.student.dto;

import com.placementhub.enums.PlacementStatus;

import java.time.LocalDateTime;
import java.util.Set;

public class StudentDto {

    private Long id;
    private Long userId;
    private String name;
    private String email;
    private String usn;
    private String department;
    private Integer batch;
    private Double cgpa;
    private Integer backlogs;
    private String phone;
    private Set<String> skills;
    private PlacementStatus placementStatus;
    private String companyPlaced;
    private String resumeUrl;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;

    public StudentDto() {
    }

    public StudentDto(Long id, Long userId, String name, String email, String usn, String department,
                      Integer batch, Double cgpa, Integer backlogs, String phone, Set<String> skills,
                      PlacementStatus placementStatus, String companyPlaced, String resumeUrl,
                      LocalDateTime createdAt, LocalDateTime updatedAt) {
        this.id = id;
        this.userId = userId;
        this.name = name;
        this.email = email;
        this.usn = usn;
        this.department = department;
        this.batch = batch;
        this.cgpa = cgpa;
        this.backlogs = backlogs;
        this.phone = phone;
        this.skills = skills;
        this.placementStatus = placementStatus;
        this.companyPlaced = companyPlaced;
        this.resumeUrl = resumeUrl;
        this.createdAt = createdAt;
        this.updatedAt = updatedAt;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public Long getUserId() {
        return userId;
    }

    public void setUserId(Long userId) {
        this.userId = userId;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getUsn() {
        return usn;
    }

    public void setUsn(String usn) {
        this.usn = usn;
    }

    public String getDepartment() {
        return department;
    }

    public void setDepartment(String department) {
        this.department = department;
    }

    public Integer getBatch() {
        return batch;
    }

    public void setBatch(Integer batch) {
        this.batch = batch;
    }

    public Double getCgpa() {
        return cgpa;
    }

    public void setCgpa(Double cgpa) {
        this.cgpa = cgpa;
    }

    public Integer getBacklogs() {
        return backlogs;
    }

    public void setBacklogs(Integer backlogs) {
        this.backlogs = backlogs;
    }

    public String getPhone() {
        return phone;
    }

    public void setPhone(String phone) {
        this.phone = phone;
    }

    public Set<String> getSkills() {
        return skills;
    }

    public void setSkills(Set<String> skills) {
        this.skills = skills;
    }

    public PlacementStatus getPlacementStatus() {
        return placementStatus;
    }

    public void setPlacementStatus(PlacementStatus placementStatus) {
        this.placementStatus = placementStatus;
    }

    public String getCompanyPlaced() {
        return companyPlaced;
    }

    public void setCompanyPlaced(String companyPlaced) {
        this.companyPlaced = companyPlaced;
    }

    public String getResumeUrl() {
        return resumeUrl;
    }

    public void setResumeUrl(String resumeUrl) {
        this.resumeUrl = resumeUrl;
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

    public static StudentDtoBuilder builder() {
        return new StudentDtoBuilder();
    }

    public static class StudentDtoBuilder {
        private Long id;
        private Long userId;
        private String name;
        private String email;
        private String usn;
        private String department;
        private Integer batch;
        private Double cgpa;
        private Integer backlogs;
        private String phone;
        private Set<String> skills;
        private PlacementStatus placementStatus;
        private String companyPlaced;
        private String resumeUrl;
        private LocalDateTime createdAt;
        private LocalDateTime updatedAt;

        StudentDtoBuilder() {
        }

        public StudentDtoBuilder id(Long id) {
            this.id = id;
            return this;
        }

        public StudentDtoBuilder userId(Long userId) {
            this.userId = userId;
            return this;
        }

        public StudentDtoBuilder name(String name) {
            this.name = name;
            return this;
        }

        public StudentDtoBuilder email(String email) {
            this.email = email;
            return this;
        }

        public StudentDtoBuilder usn(String usn) {
            this.usn = usn;
            return this;
        }

        public StudentDtoBuilder department(String department) {
            this.department = department;
            return this;
        }

        public StudentDtoBuilder batch(Integer batch) {
            this.batch = batch;
            return this;
        }

        public StudentDtoBuilder cgpa(Double cgpa) {
            this.cgpa = cgpa;
            return this;
        }

        public StudentDtoBuilder backlogs(Integer backlogs) {
            this.backlogs = backlogs;
            return this;
        }

        public StudentDtoBuilder phone(String phone) {
            this.phone = phone;
            return this;
        }

        public StudentDtoBuilder skills(Set<String> skills) {
            this.skills = skills;
            return this;
        }

        public StudentDtoBuilder placementStatus(PlacementStatus placementStatus) {
            this.placementStatus = placementStatus;
            return this;
        }

        public StudentDtoBuilder companyPlaced(String companyPlaced) {
            this.companyPlaced = companyPlaced;
            return this;
        }

        public StudentDtoBuilder resumeUrl(String resumeUrl) {
            this.resumeUrl = resumeUrl;
            return this;
        }

        public StudentDtoBuilder createdAt(LocalDateTime createdAt) {
            this.createdAt = createdAt;
            return this;
        }

        public StudentDtoBuilder updatedAt(LocalDateTime updatedAt) {
            this.updatedAt = updatedAt;
            return this;
        }

        public StudentDto build() {
            return new StudentDto(id, userId, name, email, usn, department, batch, cgpa, backlogs, phone, skills, placementStatus, companyPlaced, resumeUrl, createdAt, updatedAt);
        }
    }
}
