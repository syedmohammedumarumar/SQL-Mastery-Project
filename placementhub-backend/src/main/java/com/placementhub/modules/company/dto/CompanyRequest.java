package com.placementhub.modules.company.dto;

import com.placementhub.enums.CompanyType;
import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

import java.util.List;

public class CompanyRequest {

    @NotBlank(message = "Company name is required")
    private String name;

    private String logoUrl;

    @NotBlank(message = "Job role title is required")
    private String role;

    private String location;

    @NotNull(message = "Package CTC is required")
    @DecimalMin(value = "0.0", message = "Package CTC cannot be negative")
    private Double packageCtc;

    private CompanyType companyType = CompanyType.PRODUCT;

    private String status = "Active";

    private String website;

    private String description;

    private EligibilityCriteriaDto eligibilityCriteria;

    private List<HiringStepDto> hiringSteps;

    public CompanyRequest() {
    }

    public CompanyRequest(String name, String logoUrl, String role, String location, Double packageCtc,
                          CompanyType companyType, String status, String website, String description,
                          EligibilityCriteriaDto eligibilityCriteria, List<HiringStepDto> hiringSteps) {
        this.name = name;
        this.logoUrl = logoUrl;
        this.role = role;
        this.location = location;
        this.packageCtc = packageCtc;
        this.companyType = companyType != null ? companyType : CompanyType.PRODUCT;
        this.status = status != null ? status : "Active";
        this.website = website;
        this.description = description;
        this.eligibilityCriteria = eligibilityCriteria;
        this.hiringSteps = hiringSteps;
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

    public static CompanyRequestBuilder builder() {
        return new CompanyRequestBuilder();
    }

    public static class CompanyRequestBuilder {
        private String name;
        private String logoUrl;
        private String role;
        private String location;
        private Double packageCtc;
        private CompanyType companyType = CompanyType.PRODUCT;
        private String status = "Active";
        private String website;
        private String description;
        private EligibilityCriteriaDto eligibilityCriteria;
        private List<HiringStepDto> hiringSteps;

        CompanyRequestBuilder() {
        }

        public CompanyRequestBuilder name(String name) {
            this.name = name;
            return this;
        }

        public CompanyRequestBuilder logoUrl(String logoUrl) {
            this.logoUrl = logoUrl;
            return this;
        }

        public CompanyRequestBuilder role(String role) {
            this.role = role;
            return this;
        }

        public CompanyRequestBuilder location(String location) {
            this.location = location;
            return this;
        }

        public CompanyRequestBuilder packageCtc(Double packageCtc) {
            this.packageCtc = packageCtc;
            return this;
        }

        public CompanyRequestBuilder companyType(CompanyType companyType) {
            this.companyType = companyType;
            return this;
        }

        public CompanyRequestBuilder status(String status) {
            this.status = status;
            return this;
        }

        public CompanyRequestBuilder website(String website) {
            this.website = website;
            return this;
        }

        public CompanyRequestBuilder description(String description) {
            this.description = description;
            return this;
        }

        public CompanyRequestBuilder eligibilityCriteria(EligibilityCriteriaDto eligibilityCriteria) {
            this.eligibilityCriteria = eligibilityCriteria;
            return this;
        }

        public CompanyRequestBuilder hiringSteps(List<HiringStepDto> hiringSteps) {
            this.hiringSteps = hiringSteps;
            return this;
        }

        public CompanyRequest build() {
            return new CompanyRequest(name, logoUrl, role, location, packageCtc, companyType, status, website, description, eligibilityCriteria, hiringSteps);
        }
    }
}
