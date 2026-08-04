package com.placementhub.modules.company.entity;

import jakarta.persistence.*;

import java.util.HashSet;
import java.util.Set;

@Entity
@Table(name = "eligibility_criteria")
public class EligibilityCriteria {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "min_cgpa")
    private Double minCgpa = 0.0;

    @Column(name = "max_backlogs")
    private Integer maxBacklogs = 0;

    @ElementCollection(fetch = FetchType.EAGER)
    @CollectionTable(name = "criteria_branches", joinColumns = @JoinColumn(name = "eligibility_criteria_id"))
    @Column(name = "branch")
    private Set<String> allowedBranches = new HashSet<>();

    @Column(name = "batch_year")
    private Integer batchYear;

    public EligibilityCriteria() {
    }

    public EligibilityCriteria(Long id, Double minCgpa, Integer maxBacklogs, Set<String> allowedBranches, Integer batchYear) {
        this.id = id;
        this.minCgpa = minCgpa != null ? minCgpa : 0.0;
        this.maxBacklogs = maxBacklogs != null ? maxBacklogs : 0;
        this.allowedBranches = allowedBranches != null ? allowedBranches : new HashSet<>();
        this.batchYear = batchYear;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public Double getMinCgpa() {
        return minCgpa;
    }

    public void setMinCgpa(Double minCgpa) {
        this.minCgpa = minCgpa;
    }

    public Integer getMaxBacklogs() {
        return maxBacklogs;
    }

    public void setMaxBacklogs(Integer maxBacklogs) {
        this.maxBacklogs = maxBacklogs;
    }

    public Set<String> getAllowedBranches() {
        return allowedBranches;
    }

    public void setAllowedBranches(Set<String> allowedBranches) {
        this.allowedBranches = allowedBranches;
    }

    public Integer getBatchYear() {
        return batchYear;
    }

    public void setBatchYear(Integer batchYear) {
        this.batchYear = batchYear;
    }

    public static EligibilityCriteriaBuilder builder() {
        return new EligibilityCriteriaBuilder();
    }

    public static class EligibilityCriteriaBuilder {
        private Long id;
        private Double minCgpa = 0.0;
        private Integer maxBacklogs = 0;
        private Set<String> allowedBranches = new HashSet<>();
        private Integer batchYear;

        EligibilityCriteriaBuilder() {
        }

        public EligibilityCriteriaBuilder id(Long id) {
            this.id = id;
            return this;
        }

        public EligibilityCriteriaBuilder minCgpa(Double minCgpa) {
            this.minCgpa = minCgpa;
            return this;
        }

        public EligibilityCriteriaBuilder maxBacklogs(Integer maxBacklogs) {
            this.maxBacklogs = maxBacklogs;
            return this;
        }

        public EligibilityCriteriaBuilder allowedBranches(Set<String> allowedBranches) {
            this.allowedBranches = allowedBranches;
            return this;
        }

        public EligibilityCriteriaBuilder batchYear(Integer batchYear) {
            this.batchYear = batchYear;
            return this;
        }

        public EligibilityCriteria build() {
            return new EligibilityCriteria(id, minCgpa, maxBacklogs, allowedBranches, batchYear);
        }
    }
}
