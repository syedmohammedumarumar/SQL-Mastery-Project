package com.placementhub.modules.analytics.dto;

public class DepartmentStatsDto {

    private String department;
    private long totalStudents;
    private long placedStudents;
    private long unplacedStudents;
    private double placementRate;

    public DepartmentStatsDto() {
    }

    public DepartmentStatsDto(String department, long totalStudents, long placedStudents, long unplacedStudents, double placementRate) {
        this.department = department;
        this.totalStudents = totalStudents;
        this.placedStudents = placedStudents;
        this.unplacedStudents = unplacedStudents;
        this.placementRate = placementRate;
    }

    public String getDepartment() {
        return department;
    }

    public void setDepartment(String department) {
        this.department = department;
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

    public static DepartmentStatsDtoBuilder builder() {
        return new DepartmentStatsDtoBuilder();
    }

    public static class DepartmentStatsDtoBuilder {
        private String department;
        private long totalStudents;
        private long placedStudents;
        private long unplacedStudents;
        private double placementRate;

        DepartmentStatsDtoBuilder() {
        }

        public DepartmentStatsDtoBuilder department(String department) {
            this.department = department;
            return this;
        }

        public DepartmentStatsDtoBuilder totalStudents(long totalStudents) {
            this.totalStudents = totalStudents;
            return this;
        }

        public DepartmentStatsDtoBuilder placedStudents(long placedStudents) {
            this.placedStudents = placedStudents;
            return this;
        }

        public DepartmentStatsDtoBuilder unplacedStudents(long unplacedStudents) {
            this.unplacedStudents = unplacedStudents;
            return this;
        }

        public DepartmentStatsDtoBuilder placementRate(double placementRate) {
            this.placementRate = placementRate;
            return this;
        }

        public DepartmentStatsDto build() {
            return new DepartmentStatsDto(department, totalStudents, placedStudents, unplacedStudents, placementRate);
        }
    }
}
