package com.placementhub.modules.company.service;

import com.placementhub.enums.PlacementStatus;
import com.placementhub.exception.ResourceNotFoundException;
import com.placementhub.modules.company.dto.ApplicationDto;
import com.placementhub.modules.company.dto.CompanyDto;
import com.placementhub.modules.company.entity.Company;
import com.placementhub.modules.company.entity.StudentApplication;
import com.placementhub.modules.company.repository.StudentApplicationRepository;
import com.placementhub.modules.student.dto.StudentDto;
import com.placementhub.modules.student.entity.StudentProfile;
import com.placementhub.modules.student.repository.StudentRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class ApplicationManagementServiceImpl implements ApplicationManagementService {

    private static final Logger log = LoggerFactory.getLogger(ApplicationManagementServiceImpl.class);

    private final StudentApplicationRepository applicationRepository;
    private final StudentRepository studentRepository;

    public ApplicationManagementServiceImpl(
            StudentApplicationRepository applicationRepository,
            StudentRepository studentRepository
    ) {
        this.applicationRepository = applicationRepository;
        this.studentRepository = studentRepository;
    }

    @Override
    @Transactional(readOnly = true)
    public ApplicationDto getApplicationById(Long id) {
        StudentApplication application = applicationRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("StudentApplication", "id", id));
        return mapToDto(application);
    }

    @Override
    @Transactional(readOnly = true)
    public List<ApplicationDto> getApplicationsByStudentId(Long studentId) {
        return applicationRepository.findByStudentId(studentId).stream()
                .map(this::mapToDto)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional(readOnly = true)
    public List<ApplicationDto> getApplicationsByCompanyId(Long companyId) {
        return applicationRepository.findByCompanyId(companyId).stream()
                .map(this::mapToDto)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional
    public ApplicationDto updateApplicationStatus(Long id, String status) {
        StudentApplication application = applicationRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("StudentApplication", "id", id));

        application.setStatus(status);
        StudentApplication saved = applicationRepository.save(application);

        // Update student profile placement status if SELECTED
        if ("SELECTED".equalsIgnoreCase(status) && saved.getStudent() != null) {
            StudentProfile student = saved.getStudent();
            student.setPlacementStatus(PlacementStatus.PLACED);
            if (saved.getCompany() != null) {
                student.setCompanyPlaced(saved.getCompany().getName());
            }
            studentRepository.save(student);
            log.info("Student USN {} marked as PLACED at {}", student.getUsn(), student.getCompanyPlaced());
        }

        log.info("Application ID {} status updated to {}", id, status);
        return mapToDto(saved);
    }

    @Override
    @Transactional
    public List<ApplicationDto> bulkUpdateApplicationStatus(List<Long> applicationIds, String status) {
        List<StudentApplication> applications = applicationRepository.findAllById(applicationIds);
        List<ApplicationDto> updatedList = new ArrayList<>();

        for (StudentApplication application : applications) {
            application.setStatus(status);
            StudentApplication saved = applicationRepository.save(application);

            if ("SELECTED".equalsIgnoreCase(status) && saved.getStudent() != null) {
                StudentProfile student = saved.getStudent();
                student.setPlacementStatus(PlacementStatus.PLACED);
                if (saved.getCompany() != null) {
                    student.setCompanyPlaced(saved.getCompany().getName());
                }
                studentRepository.save(student);
            }

            updatedList.add(mapToDto(saved));
        }

        log.info("Bulk updated {} applications to status {}", applications.size(), status);
        return updatedList;
    }

    private ApplicationDto mapToDto(StudentApplication app) {
        StudentProfile s = app.getStudent();
        StudentDto studentDto = null;
        if (s != null) {
            studentDto = StudentDto.builder()
                    .id(s.getId())
                    .userId(s.getUser() != null ? s.getUser().getId() : null)
                    .name(s.getUser() != null ? s.getUser().getName() : null)
                    .email(s.getUser() != null ? s.getUser().getEmail() : null)
                    .usn(s.getUsn())
                    .department(s.getDepartment())
                    .batch(s.getBatch())
                    .cgpa(s.getCgpa())
                    .backlogs(s.getBacklogs())
                    .phone(s.getPhone())
                    .skills(s.getSkills())
                    .placementStatus(s.getPlacementStatus())
                    .companyPlaced(s.getCompanyPlaced())
                    .resumeUrl(s.getResumeUrl())
                    .build();
        }

        Company c = app.getCompany();
        CompanyDto companyDto = null;
        if (c != null) {
            companyDto = CompanyDto.builder()
                    .id(c.getId())
                    .name(c.getName())
                    .role(c.getRole())
                    .packageCtc(c.getPackageCtc())
                    .companyType(c.getCompanyType())
                    .status(c.getStatus())
                    .build();
        }

        return ApplicationDto.builder()
                .id(app.getId())
                .student(studentDto)
                .company(companyDto)
                .applicationDate(app.getApplicationDate())
                .status(app.getStatus())
                .build();
    }
}
