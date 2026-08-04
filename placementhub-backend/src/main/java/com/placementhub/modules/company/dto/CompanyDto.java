package com.placementhub.modules.company.dto;

import com.placementhub.enums.CompanyType;

import java.time.LocalDateTime;
import java.util.List;

public class CompanyDto {

    private Long id;
    private String name;
    private String logoUrl;
    private String role;
    private String location;
    private Double packageCtc;
    private CompanyType companyType;
    private String status;
    private String website;
    private String description;
    private EligibilityCriteriaDto eligibilityCriteria;
    private List<HiringStepDto> hiringSteps;
    private Long applicantCount;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;

    public CompanyDto() {
    }

    public CompanyDto(Long id, String name, String logoUrl, String role, String location, Double packageCtc,
                      CompanyType companyType, String status, String website, String description,
                      EligibilityCriteriaDto eligibilityCriteria, List<HiringStepDto> hiringSteps,
                      Long applicantCount, LocalDateTime createdAt, LocalDateTime updatedAt) {
        this.id = id;
        this.name = name;
        this.logoUrl = logoUrl;
        this.role = role;
        this.location = location;
        this.packageCtc = packageCtc;
        this.companyType = companyType;
        this.status = status;
        this.website = website;
        this.description = description;
        this.eligibilityCriteria = eligibilityCriteria;
        this.hiringSteps = hiringSteps;
        this.applicantCount = applicantCount;
        this.createdAt = createdAt;
        this.updatedAt = updatedAt;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getLogoUrl() {
        return logoUrl;
    }

    public void setLogoUrl(String logoUrl) {
        this.logoUrl = logoUrl;
    }

    public String getRole() {
        return role;
    }

    public void setRole(String role) {
        this.role = role;
    }

    public String getLocation() {
        return location;
    }

    public void setLocation(String location) {
        this.location = location;
    }

    public Double getPackageCtc() {
        return packageCtc;
    }

    public void setPackageCtc(Double packageCtc) {
        this.packageCtc = packageCtc;
    }

    public CompanyType getCompanyType() {
        return companyType;
    }

    public void setCompanyType(CompanyType companyType) {
        this.companyType = companyType;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public String getWebsite() {
        return website;
    }

    public void setWebsite(String website) {
        this.website = website;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public EligibilityCriteriaDto getEligibilityCriteria() {
        return eligibilityCriteria;
    }

    public void setEligibilityCriteria(EligibilityCriteriaDto eligibilityCriteria) {
        this.eligibilityCriteria = eligibilityCriteria;
    }

    public List<HiringStepDto> getHiringSteps() {
        return hiringSteps;
    }

    public void setHiringSteps(List<HiringStepDto> hiringSteps) {
        this.hiringSteps = hiringSteps;
    }

    public Long getApplicantCount() {
        return applicantCount;
    }

    public void setApplicantCount(Long applicantCount) {
        this.applicantCount = applicantCount;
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

    public static CompanyDtoBuilder builder() {
        return new CompanyDtoBuilder();
    }

    public static class CompanyDtoBuilder {
        private Long id;
        private String name;
        private String logoUrl;
        private String role;
        private String location;
        private Double packageCtc;
        private CompanyType companyType;
        private String status;
        private String website;
        private String description;
        private EligibilityCriteriaDto eligibilityCriteria;
        private List<HiringStepDto> hiringSteps;
        private Long applicantCount;
        private LocalDateTime createdAt;
        private LocalDateTime updatedAt;

        CompanyDtoBuilder() {
        }

        public CompanyDtoBuilder id(Long id) {
            this.id = id;
            return this;
        }

        public CompanyDtoBuilder name(String name) {
            this.name = name;
            return this;
        }

        public CompanyDtoBuilder logoUrl(String logoUrl) {
            this.logoUrl = logoUrl;
            return this;
        }

        public CompanyDtoBuilder role(String role) {
            this.role = role;
            return this;
        }

        public CompanyDtoBuilder location(String location) {
            this.location = location;
            return this;
        }

        public CompanyDtoBuilder packageCtc(Double packageCtc) {
            this.packageCtc = packageCtc;
            return this;
        }

        public CompanyDtoBuilder companyType(CompanyType companyType) {
            this.companyType = companyType;
            return this;
        }

        public CompanyDtoBuilder status(String status) {
            this.status = status;
            return this;
        }

        public CompanyDtoBuilder website(String website) {
            this.website = website;
            return this;
        }

        public CompanyDtoBuilder description(String description) {
            this.description = description;
            return this;
        }

        public CompanyDtoBuilder eligibilityCriteria(EligibilityCriteriaDto eligibilityCriteria) {
            this.eligibilityCriteria = eligibilityCriteria;
            return this;
        }

        public CompanyDtoBuilder hiringSteps(List<HiringStepDto> hiringSteps) {
            this.hiringSteps = hiringSteps;
            return this;
        }

        public CompanyDtoBuilder applicantCount(Long applicantCount) {
            this.applicantCount = applicantCount;
            return this;
        }

        public CompanyDtoBuilder createdAt(LocalDateTime createdAt) {
            this.createdAt = createdAt;
            return this;
        }

        public CompanyDtoBuilder updatedAt(LocalDateTime updatedAt) {
            this.updatedAt = updatedAt;
            return this;
        }

        public CompanyDto build() {
            return new CompanyDto(id, name, logoUrl, role, location, packageCtc, companyType, status, website, description, eligibilityCriteria, hiringSteps, applicantCount, createdAt, updatedAt);
        }
    }
}
