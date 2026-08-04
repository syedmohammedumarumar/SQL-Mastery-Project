package com.placementhub.modules.analytics.dto;

public class PackageDistributionDto {

    private String rangeLabel;
    private long studentCount;
    private double percentage;

    public PackageDistributionDto() {
    }

    public PackageDistributionDto(String rangeLabel, long studentCount, double percentage) {
        this.rangeLabel = rangeLabel;
        this.studentCount = studentCount;
        this.percentage = percentage;
    }

    public String getRangeLabel() {
        return rangeLabel;
    }

    public void setRangeLabel(String rangeLabel) {
        this.rangeLabel = rangeLabel;
    }

    public long getStudentCount() {
        return studentCount;
    }

    public void setStudentCount(long studentCount) {
        this.studentCount = studentCount;
    }

    public double getPercentage() {
        return percentage;
    }

    public void setPercentage(double percentage) {
        this.percentage = percentage;
    }

    public static PackageDistributionDtoBuilder builder() {
        return new PackageDistributionDtoBuilder();
    }

    public static class PackageDistributionDtoBuilder {
        private String rangeLabel;
        private long studentCount;
        private double percentage;

        PackageDistributionDtoBuilder() {
        }

        public PackageDistributionDtoBuilder rangeLabel(String rangeLabel) {
            this.rangeLabel = rangeLabel;
            return this;
        }

        public PackageDistributionDtoBuilder studentCount(long studentCount) {
            this.studentCount = studentCount;
            return this;
        }

        public PackageDistributionDtoBuilder percentage(double percentage) {
            this.percentage = percentage;
            return this;
        }

        public PackageDistributionDto build() {
            return new PackageDistributionDto(rangeLabel, studentCount, percentage);
        }
    }
}
