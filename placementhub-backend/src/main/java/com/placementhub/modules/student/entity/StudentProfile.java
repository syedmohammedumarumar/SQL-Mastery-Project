package com.placementhub.modules.student.entity;

import com.placementhub.audit.BaseEntity;
import com.placementhub.enums.PlacementStatus;
import com.placementhub.modules.auth.entity.User;
import jakarta.persistence.*;

import java.util.HashSet;
import java.util.Set;

@Entity
@Table(name = "student_profiles", uniqueConstraints = {
        @UniqueConstraint(columnNames = "usn")
})
public class StudentProfile extends BaseEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @OneToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "user_id", nullable = false, unique = true)
    private User user;

    @Column(name = "usn", nullable = false, unique = true, length = 20)
    private String usn;

    @Column(name = "department", nullable = false, length = 50)
    private String department;

    @Column(name = "batch")
    private Integer batch;

    @Column(name = "cgpa")
    private Double cgpa;

    @Column(name = "backlogs")
    private Integer backlogs = 0;

    @Column(name = "phone", length = 20)
    private String phone;

    @ElementCollection(fetch = FetchType.EAGER)
    @CollectionTable(name = "student_skills", joinColumns = @JoinColumn(name = "student_profile_id"))
    @Column(name = "skill")
    private Set<String> skills = new HashSet<>();

    @Enumerated(EnumType.STRING)
    @Column(name = "placement_status", nullable = false, length = 30)
    private PlacementStatus placementStatus = PlacementStatus.UNPLACED;

    @Column(name = "company_placed")
    private String companyPlaced;

    @Column(name = "resume_url", length = 500)
    private String resumeUrl;

    @Column(name = "resume_public_id", length = 255)
    private String resumePublicId;

    public StudentProfile() {
    }

    public StudentProfile(Long id, User user, String usn, String department, Integer batch, Double cgpa,
                          Integer backlogs, String phone, Set<String> skills, PlacementStatus placementStatus,
                          String companyPlaced, String resumeUrl, String resumePublicId) {
        this.id = id;
        this.user = user;
        this.usn = usn;
        this.department = department;
        this.batch = batch;
        this.cgpa = cgpa;
        this.backlogs = backlogs != null ? backlogs : 0;
        this.phone = phone;
        this.skills = skills != null ? skills : new HashSet<>();
        this.placementStatus = placementStatus != null ? placementStatus : PlacementStatus.UNPLACED;
        this.companyPlaced = companyPlaced;
        this.resumeUrl = resumeUrl;
        this.resumePublicId = resumePublicId;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public User getUser() {
        return user;
    }

    public void setUser(User user) {
        this.user = user;
    }

    public String getUsn() {
        return usn;
    }

    public void setUsn(String usn) {
        this.usn = usn;
    }

    public String getDepartment() {
        return department;
    }

    public void setDepartment(String department) {
        this.department = department;
    }

    public Integer getBatch() {
        return batch;
    }

    public void setBatch(Integer batch) {
        this.batch = batch;
    }

    public Double getCgpa() {
        return cgpa;
    }

    public void setCgpa(Double cgpa) {
        this.cgpa = cgpa;
    }

    public Integer getBacklogs() {
        return backlogs;
    }

    public void setBacklogs(Integer backlogs) {
        this.backlogs = backlogs;
    }

    public String getPhone() {
        return phone;
    }

    public void setPhone(String phone) {
        this.phone = phone;
    }

    public Set<String> getSkills() {
        return skills;
    }

    public void setSkills(Set<String> skills) {
        this.skills = skills;
    }

    public PlacementStatus getPlacementStatus() {
        return placementStatus;
    }

    public void setPlacementStatus(PlacementStatus placementStatus) {
        this.placementStatus = placementStatus;
    }

    public String getCompanyPlaced() {
        return companyPlaced;
    }

    public void setCompanyPlaced(String companyPlaced) {
        this.companyPlaced = companyPlaced;
    }

    public String getResumeUrl() {
        return resumeUrl;
    }

    public void setResumeUrl(String resumeUrl) {
        this.resumeUrl = resumeUrl;
    }

    public String getResumePublicId() {
        return resumePublicId;
    }

    public void setResumePublicId(String resumePublicId) {
        this.resumePublicId = resumePublicId;
    }

    public static StudentProfileBuilder builder() {
        return new StudentProfileBuilder();
    }

    public static class StudentProfileBuilder {
        private Long id;
        private User user;
        private String usn;
        private String department;
        private Integer batch;
        private Double cgpa;
        private Integer backlogs = 0;
        private String phone;
        private Set<String> skills = new HashSet<>();
        private PlacementStatus placementStatus = PlacementStatus.UNPLACED;
        private String companyPlaced;
        private String resumeUrl;
        private String resumePublicId;

        StudentProfileBuilder() {
        }

        public StudentProfileBuilder id(Long id) {
            this.id = id;
            return this;
        }

        public StudentProfileBuilder user(User user) {
            this.user = user;
            return this;
        }

        public StudentProfileBuilder usn(String usn) {
            this.usn = usn;
            return this;
        }

        public StudentProfileBuilder department(String department) {
            this.department = department;
            return this;
        }

        public StudentProfileBuilder batch(Integer batch) {
            this.batch = batch;
            return this;
        }

        public StudentProfileBuilder cgpa(Double cgpa) {
            this.cgpa = cgpa;
            return this;
        }

        public StudentProfileBuilder backlogs(Integer backlogs) {
            this.backlogs = backlogs;
            return this;
        }

        public StudentProfileBuilder phone(String phone) {
            this.phone = phone;
            return this;
        }

        public StudentProfileBuilder skills(Set<String> skills) {
            this.skills = skills;
            return this;
        }

        public StudentProfileBuilder placementStatus(PlacementStatus placementStatus) {
            this.placementStatus = placementStatus;
            return this;
        }

        public StudentProfileBuilder companyPlaced(String companyPlaced) {
            this.companyPlaced = companyPlaced;
            return this;
        }

        public StudentProfileBuilder resumeUrl(String resumeUrl) {
            this.resumeUrl = resumeUrl;
            return this;
        }

        public StudentProfileBuilder resumePublicId(String resumePublicId) {
            this.resumePublicId = resumePublicId;
            return this;
        }

        public StudentProfile build() {
            return new StudentProfile(id, user, usn, department, batch, cgpa, backlogs, phone, skills, placementStatus, companyPlaced, resumeUrl, resumePublicId);
        }
    }
}
