package com.placementhub.modules.analytics.dto;

public class DashboardStatsDto {

    private long totalStudents;
    private long placedStudents;
    private long unplacedStudents;
    private double placementRate;
    private long totalCompanies;
    private long totalApplications;
    private double highestPackage;
    private double averagePackage;

    public DashboardStatsDto() {
    }

    public DashboardStatsDto(long totalStudents, long placedStudents, long unplacedStudents, double placementRate,
                             long totalCompanies, long totalApplications, double highestPackage, double averagePackage) {
        this.totalStudents = totalStudents;
        this.placedStudents = placedStudents;
        this.unplacedStudents = unplacedStudents;
        this.placementRate = placementRate;
        this.totalCompanies = totalCompanies;
        this.totalApplications = totalApplications;
        this.highestPackage = highestPackage;
        this.averagePackage = averagePackage;
    }

    public long getTotalStudents() {
        return totalStudents;
    }

    public void setTotalStudents(long totalStudents) {
        this.totalStudents = totalStudents;
    }

    public long getPlacedStudents() {
        return placedStudents;
    }

    public void setPlacedStudents(long placedStudents) {
        this.placedStudents = placedStudents;
    }

    public long getUnplacedStudents() {
        return unplacedStudents;
    }

    public void setUnplacedStudents(long unplacedStudents) {
        this.unplacedStudents = unplacedStudents;
    }

    public double getPlacementRate() {
        return placementRate;
    }

    public void setPlacementRate(double placementRate) {
        this.placementRate = placementRate;
    }

    public long getTotalCompanies() {
        return totalCompanies;
    }

    public void setTotalCompanies(long totalCompanies) {
        this.totalCompanies = totalCompanies;
    }

    public long getTotalApplications() {
        return totalApplications;
    }

    public void setTotalApplications(long totalApplications) {
        this.totalApplications = totalApplications;
    }

    public double getHighestPackage() {
        return highestPackage;
    }

    public void setHighestPackage(double highestPackage) {
        this.highestPackage = highestPackage;
    }

    public double getAveragePackage() {
        return averagePackage;
    }

    public void setAveragePackage(double averagePackage) {
        this.averagePackage = averagePackage;
    }

    public static DashboardStatsDtoBuilder builder() {
        return new DashboardStatsDtoBuilder();
    }

    public static class DashboardStatsDtoBuilder {
        private long totalStudents;
        private long placedStudents;
        private long unplacedStudents;
        private double placementRate;
        private long totalCompanies;
        private long totalApplications;
        private double highestPackage;
        private double averagePackage;

        DashboardStatsDtoBuilder() {
        }

        public DashboardStatsDtoBuilder totalStudents(long totalStudents) {
            this.totalStudents = totalStudents;
            return this;
        }

        public DashboardStatsDtoBuilder placedStudents(long placedStudents) {
            this.placedStudents = placedStudents;
            return this;
        }

        public DashboardStatsDtoBuilder unplacedStudents(long unplacedStudents) {
            this.unplacedStudents = unplacedStudents;
            return this;
        }

        public DashboardStatsDtoBuilder placementRate(double placementRate) {
            this.placementRate = placementRate;
            return this;
        }

        public DashboardStatsDtoBuilder totalCompanies(long totalCompanies) {
            this.totalCompanies = totalCompanies;
            return this;
        }

        public DashboardStatsDtoBuilder totalApplications(long totalApplications) {
            this.totalApplications = totalApplications;
            return this;
        }

        public DashboardStatsDtoBuilder highestPackage(double highestPackage) {
            this.highestPackage = highestPackage;
            return this;
        }

        public DashboardStatsDtoBuilder averagePackage(double averagePackage) {
            this.averagePackage = averagePackage;
            return this;
        }

        public DashboardStatsDto build() {
            return new DashboardStatsDto(totalStudents, placedStudents, unplacedStudents, placementRate, totalCompanies, totalApplications, highestPackage, averagePackage);
        }
    }
}
