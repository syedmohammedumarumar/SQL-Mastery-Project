package com.placementhub.modules.student.dto;

import com.placementhub.enums.PlacementStatus;
import jakarta.validation.constraints.*;

import java.util.Set;

public class StudentUpdateRequest {

    @NotBlank(message = "USN is required")
    private String usn;

    @NotBlank(message = "Department is required")
    private String department;

    @NotNull(message = "Batch year is required")
    @Min(value = 2000, message = "Invalid batch year")
    private Integer batch;

    @NotNull(message = "CGPA is required")
    @DecimalMin(value = "0.0", message = "CGPA must be at least 0.0")
    @DecimalMax(value = "10.0", message = "CGPA cannot exceed 10.0")
    private Double cgpa;

    @Min(value = 0, message = "Backlogs cannot be negative")
    private Integer backlogs = 0;

    @Pattern(regexp = "^[0-9+ -]{10,15}$", message = "Invalid phone number format")
    private String phone;

    private Set<String> skills;

    private PlacementStatus placementStatus;

    private String companyPlaced;

    public StudentUpdateRequest() {
    }

    public StudentUpdateRequest(String usn, String department, Integer batch, Double cgpa, Integer backlogs,
                                String phone, Set<String> skills, PlacementStatus placementStatus, String companyPlaced) {
        this.usn = usn;
        this.department = department;
        this.batch = batch;
        this.cgpa = cgpa;
        this.backlogs = backlogs != null ? backlogs : 0;
        this.phone = phone;
        this.skills = skills;
        this.placementStatus = placementStatus;
        this.companyPlaced = companyPlaced;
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

    public static StudentUpdateRequestBuilder builder() {
        return new StudentUpdateRequestBuilder();
    }

    public static class StudentUpdateRequestBuilder {
        private String usn;
        private String department;
        private Integer batch;
        private Double cgpa;
        private Integer backlogs = 0;
        private String phone;
        private Set<String> skills;
        private PlacementStatus placementStatus;
        private String companyPlaced;

        StudentUpdateRequestBuilder() {
        }

        public StudentUpdateRequestBuilder usn(String usn) {
            this.usn = usn;
            return this;
        }

        public StudentUpdateRequestBuilder department(String department) {
            this.department = department;
            return this;
        }

        public StudentUpdateRequestBuilder batch(Integer batch) {
            this.batch = batch;
            return this;
        }

        public StudentUpdateRequestBuilder cgpa(Double cgpa) {
            this.cgpa = cgpa;
            return this;
        }

        public StudentUpdateRequestBuilder backlogs(Integer backlogs) {
            this.backlogs = backlogs;
            return this;
        }

        public StudentUpdateRequestBuilder phone(String phone) {
            this.phone = phone;
            return this;
        }

        public StudentUpdateRequestBuilder skills(Set<String> skills) {
            this.skills = skills;
            return this;
        }

        public StudentUpdateRequestBuilder placementStatus(PlacementStatus placementStatus) {
            this.placementStatus = placementStatus;
            return this;
        }

        public StudentUpdateRequestBuilder companyPlaced(String companyPlaced) {
            this.companyPlaced = companyPlaced;
            return this;
        }

        public StudentUpdateRequest build() {
            return new StudentUpdateRequest(usn, department, batch, cgpa, backlogs, phone, skills, placementStatus, companyPlaced);
        }
    }
}
