package com.placementhub.modules.company.entity;

import com.placementhub.audit.BaseEntity;
import com.placementhub.modules.student.entity.StudentProfile;
import jakarta.persistence.*;

import java.time.LocalDateTime;

@Entity
@Table(name = "student_applications", uniqueConstraints = {
        @UniqueConstraint(columnNames = {"student_profile_id", "company_id"})
})
public class StudentApplication extends BaseEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "student_profile_id", nullable = false)
    private StudentProfile student;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "company_id", nullable = false)
    private Company company;

    @Column(name = "application_date", nullable = false)
    private LocalDateTime applicationDate = LocalDateTime.now();

    @Column(name = "status", nullable = false, length = 30)
    private String status = "APPLIED"; // APPLIED, SHORTLISTED, SELECTED, REJECTED

    public StudentApplication() {
    }

    public StudentApplication(Long id, StudentProfile student, Company company, LocalDateTime applicationDate, String status) {
        this.id = id;
        this.student = student;
        this.company = company;
        this.applicationDate = applicationDate != null ? applicationDate : LocalDateTime.now();
        this.status = status != null ? status : "APPLIED";
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public StudentProfile getStudent() {
        return student;
    }

    public void setStudent(StudentProfile student) {
        this.student = student;
    }

    public Company getCompany() {
        return company;
    }

    public void setCompany(Company company) {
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

    public static StudentApplicationBuilder builder() {
        return new StudentApplicationBuilder();
    }

    public static class StudentApplicationBuilder {
        private Long id;
        private StudentProfile student;
        private Company company;
        private LocalDateTime applicationDate = LocalDateTime.now();
        private String status = "APPLIED";

        StudentApplicationBuilder() {
        }

        public StudentApplicationBuilder id(Long id) {
            this.id = id;
            return this;
        }

        public StudentApplicationBuilder student(StudentProfile student) {
            this.student = student;
            return this;
        }

        public StudentApplicationBuilder company(Company company) {
            this.company = company;
            return this;
        }

        public StudentApplicationBuilder applicationDate(LocalDateTime applicationDate) {
            this.applicationDate = applicationDate;
            return this;
        }

        public StudentApplicationBuilder status(String status) {
            this.status = status;
            return this;
        }

        public StudentApplication build() {
            return new StudentApplication(id, student, company, applicationDate, status);
        }
    }
}
