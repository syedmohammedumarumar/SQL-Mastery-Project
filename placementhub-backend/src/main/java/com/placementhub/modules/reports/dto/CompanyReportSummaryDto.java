package com.placementhub.modules.reports.dto;

public class CompanyReportSummaryDto {

    private Long companyId;
    private String companyName;
    private String role;
    private Double packageCtc;
    private long totalApplicants;
    private long shortlistedCount;
    private long selectedCount;
    private long rejectedCount;

    public CompanyReportSummaryDto() {
    }

    public CompanyReportSummaryDto(Long companyId, String companyName, String role, Double packageCtc,
                                 long totalApplicants, long shortlistedCount, long selectedCount, long rejectedCount) {
        this.companyId = companyId;
        this.companyName = companyName;
        this.role = role;
        this.packageCtc = packageCtc;
        this.totalApplicants = totalApplicants;
        this.shortlistedCount = shortlistedCount;
        this.selectedCount = selectedCount;
        this.rejectedCount = rejectedCount;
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

    public long getTotalApplicants() {
        return totalApplicants;
    }

    public void setTotalApplicants(long totalApplicants) {
        this.totalApplicants = totalApplicants;
    }

    public long getShortlistedCount() {
        return shortlistedCount;
    }

    public void setShortlistedCount(long shortlistedCount) {
        this.shortlistedCount = shortlistedCount;
    }

    public long getSelectedCount() {
        return selectedCount;
    }

    public void setSelectedCount(long selectedCount) {
        this.selectedCount = selectedCount;
    }

    public long getRejectedCount() {
        return rejectedCount;
    }

    public void setRejectedCount(long rejectedCount) {
        this.rejectedCount = rejectedCount;
    }

    public static CompanyReportSummaryDtoBuilder builder() {
        return new CompanyReportSummaryDtoBuilder();
    }

    public static class CompanyReportSummaryDtoBuilder {
        private Long companyId;
        private String companyName;
        private String role;
        private Double packageCtc;
        private long totalApplicants;
        private long shortlistedCount;
        private long selectedCount;
        private long rejectedCount;

        CompanyReportSummaryDtoBuilder() {
        }

        public CompanyReportSummaryDtoBuilder companyId(Long companyId) {
            this.companyId = companyId;
            return this;
        }

        public CompanyReportSummaryDtoBuilder companyName(String companyName) {
            this.companyName = companyName;
            return this;
        }

        public CompanyReportSummaryDtoBuilder role(String role) {
            this.role = role;
            return this;
        }

        public CompanyReportSummaryDtoBuilder packageCtc(Double packageCtc) {
            this.packageCtc = packageCtc;
            return this;
        }

        public CompanyReportSummaryDtoBuilder totalApplicants(long totalApplicants) {
            this.totalApplicants = totalApplicants;
            return this;
        }

        public CompanyReportSummaryDtoBuilder shortlistedCount(long shortlistedCount) {
            this.shortlistedCount = shortlistedCount;
            return this;
        }

        public CompanyReportSummaryDtoBuilder selectedCount(long selectedCount) {
            this.selectedCount = selectedCount;
            return this;
        }

        public CompanyReportSummaryDtoBuilder rejectedCount(long rejectedCount) {
            this.rejectedCount = rejectedCount;
            return this;
        }

        public CompanyReportSummaryDto build() {
            return new CompanyReportSummaryDto(companyId, companyName, role, packageCtc, totalApplicants, shortlistedCount, selectedCount, rejectedCount);
        }
    }
}
