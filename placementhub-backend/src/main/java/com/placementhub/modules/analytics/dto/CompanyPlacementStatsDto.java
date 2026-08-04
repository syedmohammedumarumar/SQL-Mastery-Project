package com.placementhub.modules.analytics.dto;

public class CompanyPlacementStatsDto {

    private Long companyId;
    private String companyName;
    private String role;
    private Double packageCtc;
    private long totalApplications;
    private long totalSelected;

    public CompanyPlacementStatsDto() {
    }

    public CompanyPlacementStatsDto(Long companyId, String companyName, String role, Double packageCtc, long totalApplications, long totalSelected) {
        this.companyId = companyId;
        this.companyName = companyName;
        this.role = role;
        this.packageCtc = packageCtc;
        this.totalApplications = totalApplications;
        this.totalSelected = totalSelected;
    }

    public Long getCompanyId() {
        return companyId;
    }

    public void setCompanyId(Long companyId) {
        this.companyId = companyId;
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

    public Double getPackageCtc() {
        return packageCtc;
    }

    public void setPackageCtc(Double packageCtc) {
        this.packageCtc = packageCtc;
    }

    public long getTotalApplications() {
        return totalApplications;
    }

    public void setTotalApplications(long totalApplications) {
        this.totalApplications = totalApplications;
    }

    public long getTotalSelected() {
        return totalSelected;
    }

    public void setTotalSelected(long totalSelected) {
        this.totalSelected = totalSelected;
    }

    public static CompanyPlacementStatsDtoBuilder builder() {
        return new CompanyPlacementStatsDtoBuilder();
    }

    public static class CompanyPlacementStatsDtoBuilder {
        private Long companyId;
        private String companyName;
        private String role;
        private Double packageCtc;
        private long totalApplications;
        private long totalSelected;

        CompanyPlacementStatsDtoBuilder() {
        }

        public CompanyPlacementStatsDtoBuilder companyId(Long companyId) {
            this.companyId = companyId;
            return this;
        }

        public CompanyPlacementStatsDtoBuilder companyName(String companyName) {
            this.companyName = companyName;
            return this;
        }

        public CompanyPlacementStatsDtoBuilder role(String role) {
            this.role = role;
            return this;
        }

        public CompanyPlacementStatsDtoBuilder packageCtc(Double packageCtc) {
            this.packageCtc = packageCtc;
            return this;
        }

        public CompanyPlacementStatsDtoBuilder totalApplications(long totalApplications) {
            this.totalApplications = totalApplications;
            return this;
        }

        public CompanyPlacementStatsDtoBuilder totalSelected(long totalSelected) {
            this.totalSelected = totalSelected;
            return this;
        }

        public CompanyPlacementStatsDto build() {
            return new CompanyPlacementStatsDto(companyId, companyName, role, packageCtc, totalApplications, totalSelected);
        }
    }
}
