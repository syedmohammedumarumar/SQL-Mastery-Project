package com.placementhub.modules.company.dto;

import com.placementhub.modules.student.dto.StudentDto;

import java.time.LocalDateTime;

public class ApplicationDto {

    private Long id;
    private StudentDto student;
    private CompanyDto company;
    private LocalDateTime applicationDate;
    private String status;

    public ApplicationDto() {
    }

    public ApplicationDto(Long id, StudentDto student, CompanyDto company, LocalDateTime applicationDate, String status) {
        this.id = id;
        this.student = student;
        this.company = company;
        this.applicationDate = applicationDate;
        this.status = status;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public StudentDto getStudent() {
        return student;
    }

    public void setStudent(StudentDto student) {
        this.student = student;
    }

    public CompanyDto getCompany() {
        return company;
    }

    public void setCompany(CompanyDto company) {
        this.company = company;
    }

    public LocalDateTime getApplicationDate() {
        return applicationDate;
    }

    public void setApplicationDate(LocalDateTime applicationDate) {
        this.applicationDate = applicationDate;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public static ApplicationDtoBuilder builder() {
        return new ApplicationDtoBuilder();
    }

    public static class ApplicationDtoBuilder {
        private Long id;
        private StudentDto student;
        private CompanyDto company;
        private LocalDateTime applicationDate;
        private String status;

        ApplicationDtoBuilder() {
        }

        public ApplicationDtoBuilder id(Long id) {
            this.id = id;
            return this;
        }

        public ApplicationDtoBuilder student(StudentDto student) {
            this.student = student;
            return this;
        }

        public ApplicationDtoBuilder company(CompanyDto company) {
            this.company = company;
            return this;
        }

        public ApplicationDtoBuilder applicationDate(LocalDateTime applicationDate) {
            this.applicationDate = applicationDate;
            return this;
        }

        public ApplicationDtoBuilder status(String status) {
            this.status = status;
            return this;
        }

        public ApplicationDto build() {
            return new ApplicationDto(id, student, company, applicationDate, status);
        }
    }
}
