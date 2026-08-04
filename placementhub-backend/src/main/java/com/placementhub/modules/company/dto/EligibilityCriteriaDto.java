package com.placementhub.modules.company.dto;

import java.util.Set;

public class EligibilityCriteriaDto {

    private Long id;
    private Double minCgpa;
    private Integer maxBacklogs;
    private Set<String> allowedBranches;
    private Integer batchYear;

    public EligibilityCriteriaDto() {
    }

    public EligibilityCriteriaDto(Long id, Double minCgpa, Integer maxBacklogs, Set<String> allowedBranches, Integer batchYear) {
        this.id = id;
        this.minCgpa = minCgpa;
        this.maxBacklogs = maxBacklogs;
        this.allowedBranches = allowedBranches;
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

    public static EligibilityCriteriaDtoBuilder builder() {
        return new EligibilityCriteriaDtoBuilder();
    }

    public static class EligibilityCriteriaDtoBuilder {
        private Long id;
        private Double minCgpa;
        private Integer maxBacklogs;
        private Set<String> allowedBranches;
        private Integer batchYear;

        EligibilityCriteriaDtoBuilder() {
        }

        public EligibilityCriteriaDtoBuilder id(Long id) {
            this.id = id;
            return this;
        }

        public EligibilityCriteriaDtoBuilder minCgpa(Double minCgpa) {
            this.minCgpa = minCgpa;
            return this;
        }

        public EligibilityCriteriaDtoBuilder maxBacklogs(Integer maxBacklogs) {
            this.maxBacklogs = maxBacklogs;
            return this;
        }

        public EligibilityCriteriaDtoBuilder allowedBranches(Set<String> allowedBranches) {
            this.allowedBranches = allowedBranches;
            return this;
        }

        public EligibilityCriteriaDtoBuilder batchYear(Integer batchYear) {
            this.batchYear = batchYear;
            return this;
        }

        public EligibilityCriteriaDto build() {
            return new EligibilityCriteriaDto(id, minCgpa, maxBacklogs, allowedBranches, batchYear);
        }
    }
}
