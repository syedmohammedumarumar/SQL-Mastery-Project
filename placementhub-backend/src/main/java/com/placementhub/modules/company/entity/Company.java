package com.placementhub.modules.company.entity;

import com.placementhub.audit.BaseEntity;
import com.placementhub.enums.CompanyType;
import jakarta.persistence.*;

import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "companies")
public class Company extends BaseEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "name", nullable = false)
    private String name;

    @Column(name = "logo_url", length = 500)
    private String logoUrl;

    @Column(name = "role", nullable = false)
    private String role;

    @Column(name = "location")
    private String location;

    @Column(name = "package_ctc")
    private Double packageCtc;

    @Enumerated(EnumType.STRING)
    @Column(name = "company_type", nullable = false, length = 30)
    private CompanyType companyType = CompanyType.PRODUCT;

    @Column(name = "status", nullable = false, length = 30)
    private String status = "Active"; // Active, Upcoming, Closed

    @Column(name = "website")
    private String website;

    @Column(name = "description", length = 2000)
    private String description;

    @OneToOne(cascade = CascadeType.ALL, fetch = FetchType.EAGER, orphanRemoval = true)
    @JoinColumn(name = "eligibility_criteria_id")
    private EligibilityCriteria eligibilityCriteria;

    @OneToMany(cascade = CascadeType.ALL, fetch = FetchType.EAGER, orphanRemoval = true)
    @JoinColumn(name = "company_id")
    @OrderBy("stepOrder ASC")
    private List<HiringStep> hiringSteps = new ArrayList<>();

    public Company() {
    }

    public Company(Long id, String name, String logoUrl, String role, String location, Double packageCtc,
                   CompanyType companyType, String status, String website, String description,
                   EligibilityCriteria eligibilityCriteria, List<HiringStep> hiringSteps) {
        this.id = id;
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
        this.hiringSteps = hiringSteps != null ? hiringSteps : new ArrayList<>();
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

    public EligibilityCriteria getEligibilityCriteria() {
        return eligibilityCriteria;
    }

    public void setEligibilityCriteria(EligibilityCriteria eligibilityCriteria) {
        this.eligibilityCriteria = eligibilityCriteria;
    }

    public List<HiringStep> getHiringSteps() {
        return hiringSteps;
    }

    public void setHiringSteps(List<HiringStep> hiringSteps) {
        this.hiringSteps = hiringSteps;
    }

    public static CompanyBuilder builder() {
        return new CompanyBuilder();
    }

    public static class CompanyBuilder {
        private Long id;
        private String name;
        private String logoUrl;
        private String role;
        private String location;
        private Double packageCtc;
        private CompanyType companyType = CompanyType.PRODUCT;
        private String status = "Active";
        private String website;
        private String description;
        private EligibilityCriteria eligibilityCriteria;
        private List<HiringStep> hiringSteps = new ArrayList<>();

        CompanyBuilder() {
        }

        public CompanyBuilder id(Long id) {
            this.id = id;
            return this;
        }

        public CompanyBuilder name(String name) {
            this.name = name;
            return this;
        }

        public CompanyBuilder logoUrl(String logoUrl) {
            this.logoUrl = logoUrl;
            return this;
        }

        public CompanyBuilder role(String role) {
            this.role = role;
            return this;
        }

        public CompanyBuilder location(String location) {
            this.location = location;
            return this;
        }

        public CompanyBuilder packageCtc(Double packageCtc) {
            this.packageCtc = packageCtc;
            return this;
        }

        public CompanyBuilder companyType(CompanyType companyType) {
            this.companyType = companyType;
            return this;
        }

        public CompanyBuilder status(String status) {
            this.status = status;
            return this;
        }

        public CompanyBuilder website(String website) {
            this.website = website;
            return this;
        }

        public CompanyBuilder description(String description) {
            this.description = description;
            return this;
        }

        public CompanyBuilder eligibilityCriteria(EligibilityCriteria eligibilityCriteria) {
            this.eligibilityCriteria = eligibilityCriteria;
            return this;
        }

        public CompanyBuilder hiringSteps(List<HiringStep> hiringSteps) {
            this.hiringSteps = hiringSteps;
            return this;
        }

        public Company build() {
            return new Company(id, name, logoUrl, role, location, packageCtc, companyType, status, website, description, eligibilityCriteria, hiringSteps);
        }
    }
}
