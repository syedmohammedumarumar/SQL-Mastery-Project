package com.placementhub.modules.company.service;

import com.placementhub.constants.AppConstants;
import com.placementhub.enums.CompanyType;
import com.placementhub.exception.BadRequestException;
import com.placementhub.exception.ResourceNotFoundException;
import com.placementhub.modules.company.dto.*;
import com.placementhub.modules.company.entity.Company;
import com.placementhub.modules.company.entity.EligibilityCriteria;
import com.placementhub.modules.company.entity.HiringStep;
import com.placementhub.modules.company.entity.StudentApplication;
import com.placementhub.modules.company.repository.CompanyRepository;
import com.placementhub.modules.company.repository.StudentApplicationRepository;
import com.placementhub.modules.student.dto.StudentDto;
import com.placementhub.modules.student.entity.StudentProfile;
import com.placementhub.modules.student.repository.StudentRepository;
import com.placementhub.payload.PagedResponse;
import jakarta.persistence.criteria.Join;
import jakarta.persistence.criteria.Predicate;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.util.StringUtils;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class CompanyServiceImpl implements CompanyService {

    private static final Logger log = LoggerFactory.getLogger(CompanyServiceImpl.class);

    private final CompanyRepository companyRepository;
    private final StudentRepository studentRepository;
    private final StudentApplicationRepository applicationRepository;

    public CompanyServiceImpl(
            CompanyRepository companyRepository,
            StudentRepository studentRepository,
            StudentApplicationRepository applicationRepository
    ) {
        this.companyRepository = companyRepository;
        this.studentRepository = studentRepository;
        this.applicationRepository = applicationRepository;
    }

    @Override
    @Transactional(readOnly = true)
    public PagedResponse<CompanyDto> getAllCompanies(
            int page,
            int size,
            String sortBy,
            String sortDir,
            String search,
            CompanyType companyType,
            String status,
            Double minPackage,
            String department
    ) {
        AppConstants.validatePageNumberAndSize(page, size);

        Sort sort = sortDir.equalsIgnoreCase(Sort.Direction.ASC.name()) ?
                Sort.by(sortBy).ascending() : Sort.by(sortBy).descending();

        Pageable pageable = PageRequest.of(page, size, sort);

        Specification<Company> spec = (root, query, cb) -> {
            List<Predicate> predicates = new ArrayList<>();

            if (StringUtils.hasText(search)) {
                String pattern = "%" + search.toLowerCase() + "%";
                Predicate namePred = cb.like(cb.lower(root.get("name")), pattern);
                Predicate rolePred = cb.like(cb.lower(root.get("role")), pattern);
                Predicate locPred = cb.like(cb.lower(root.get("location")), pattern);
                predicates.add(cb.or(namePred, rolePred, locPred));
            }

            if (companyType != null) {
                predicates.add(cb.equal(root.get("companyType"), companyType));
            }

            if (StringUtils.hasText(status)) {
                predicates.add(cb.equal(cb.lower(root.get("status")), status.toLowerCase()));
            }

            if (minPackage != null) {
                predicates.add(cb.greaterThanOrEqualTo(root.get("packageCtc"), minPackage));
            }

            if (StringUtils.hasText(department)) {
                Join<Company, EligibilityCriteria> eligibility = root.join("eligibilityCriteria");
                predicates.add(cb.isMember(department, eligibility.get("allowedBranches")));
            }

            return cb.and(predicates.toArray(new Predicate[0]));
        };

        Page<Company> companyPage = companyRepository.findAll(spec, pageable);

        List<CompanyDto> content = companyPage.getContent().stream()
                .map(this::mapToDto)
                .collect(Collectors.toList());

        return PagedResponse.of(
                content,
                companyPage.getNumber(),
                companyPage.getSize(),
                companyPage.getTotalElements(),
                companyPage.getTotalPages(),
                companyPage.isLast()
        );
    }

    @Override
    @Transactional(readOnly = true)
    public CompanyDto getCompanyById(Long id) {
        Company company = companyRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Company", "id", id));
        return mapToDto(company);
    }

    @Override
    @Transactional
    public CompanyDto createCompany(CompanyRequest request) {
        Company company = new Company();
        updateCompanyFields(company, request);

        Company saved = companyRepository.save(company);
        log.info("Placement drive created for company: {}", saved.getName());
        return mapToDto(saved);
    }

    @Override
    @Transactional
    public CompanyDto updateCompany(Long id, CompanyRequest request) {
        Company company = companyRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Company", "id", id));

        updateCompanyFields(company, request);

        Company saved = companyRepository.save(company);
        log.info("Placement drive updated for company ID: {}", id);
        return mapToDto(saved);
    }

    @Override
    @Transactional
    public void deleteCompany(Long id) {
        Company company = companyRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Company", "id", id));
        companyRepository.delete(company);
        log.info("Placement drive deleted for company ID: {}", id);
    }

    @Override
    @Transactional
    public ApplicationDto applyToCompany(Long studentUserId, Long companyId) {
        StudentProfile student = studentRepository.findByUserId(studentUserId)
                .orElseThrow(() -> new ResourceNotFoundException("StudentProfile", "userId", studentUserId));

        Company company = companyRepository.findById(companyId)
                .orElseThrow(() -> new ResourceNotFoundException("Company", "id", companyId));

        if (applicationRepository.existsByStudentIdAndCompanyId(student.getId(), company.getId())) {
            throw new BadRequestException("You have already applied to " + company.getName());
        }

        // Eligibility verification engine
        EligibilityCriteria criteria = company.getEligibilityCriteria();
        if (criteria != null) {
            if (criteria.getMinCgpa() != null && (student.getCgpa() == null || student.getCgpa() < criteria.getMinCgpa())) {
                throw new BadRequestException("Ineligible: Your CGPA (" + student.getCgpa() + ") is below required minimum of " + criteria.getMinCgpa());
            }

            if (criteria.getMaxBacklogs() != null && (student.getBacklogs() == null || student.getBacklogs() > criteria.getMaxBacklogs())) {
                throw new BadRequestException("Ineligible: Your active backlogs (" + student.getBacklogs() + ") exceed maximum limit of " + criteria.getMaxBacklogs());
            }

            if (criteria.getAllowedBranches() != null && !criteria.getAllowedBranches().isEmpty() &&
                    !criteria.getAllowedBranches().contains(student.getDepartment())) {
                throw new BadRequestException("Ineligible: Department '" + student.getDepartment() + "' is not eligible for this drive");
            }

            if (criteria.getBatchYear() != null && (student.getBatch() == null || !student.getBatch().equals(criteria.getBatchYear()))) {
                throw new BadRequestException("Ineligible: Batch year " + student.getBatch() + " does not match drive batch " + criteria.getBatchYear());
            }
        }

        StudentApplication application = StudentApplication.builder()
                .student(student)
                .company(company)
                .applicationDate(LocalDateTime.now())
                .status("APPLIED")
                .build();

        StudentApplication saved = applicationRepository.save(application);
        log.info("Student USN: {} successfully applied to company: {}", student.getUsn(), company.getName());
        return mapToApplicationDto(saved);
    }

    @Override
    @Transactional(readOnly = true)
    public List<ApplicationDto> getCompanyApplications(Long companyId) {
        if (!companyRepository.existsById(companyId)) {
            throw new ResourceNotFoundException("Company", "id", companyId);
        }
        return applicationRepository.findByCompanyId(companyId).stream()
                .map(this::mapToApplicationDto)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional(readOnly = true)
    public List<ApplicationDto> getMyApplications(Long studentUserId) {
        StudentProfile student = studentRepository.findByUserId(studentUserId)
                .orElseThrow(() -> new ResourceNotFoundException("StudentProfile", "userId", studentUserId));

        return applicationRepository.findByStudentId(student.getId()).stream()
                .map(this::mapToApplicationDto)
                .collect(Collectors.toList());
    }

    private void updateCompanyFields(Company company, CompanyRequest request) {
        company.setName(request.getName());
        company.setLogoUrl(request.getLogoUrl());
        company.setRole(request.getRole());
        company.setLocation(request.getLocation());
        company.setPackageCtc(request.getPackageCtc());
        company.setCompanyType(request.getCompanyType() != null ? request.getCompanyType() : CompanyType.PRODUCT);
        company.setStatus(request.getStatus() != null ? request.getStatus() : "Active");
        company.setWebsite(request.getWebsite());
        company.setDescription(request.getDescription());

        if (request.getEligibilityCriteria() != null) {
            EligibilityCriteriaDto critDto = request.getEligibilityCriteria();
            EligibilityCriteria criteria = company.getEligibilityCriteria();
            if (criteria == null) {
                criteria = new EligibilityCriteria();
            }
            criteria.setMinCgpa(critDto.getMinCgpa());
            criteria.setMaxBacklogs(critDto.getMaxBacklogs());
            criteria.setAllowedBranches(critDto.getAllowedBranches());
            criteria.setBatchYear(critDto.getBatchYear());
            company.setEligibilityCriteria(criteria);
        }

        if (request.getHiringSteps() != null) {
            company.getHiringSteps().clear();
            for (HiringStepDto stepDto : request.getHiringSteps()) {
                HiringStep step = HiringStep.builder()
                        .stepOrder(stepDto.getStepOrder())
                        .title(stepDto.getTitle())
                        .description(stepDto.getDescription())
                        .date(stepDto.getDate())
                        .build();
                company.getHiringSteps().add(step);
            }
        }
    }

    private CompanyDto mapToDto(Company company) {
        Long count = applicationRepository.countByCompanyId(company.getId());

        EligibilityCriteriaDto critDto = null;
        if (company.getEligibilityCriteria() != null) {
            EligibilityCriteria c = company.getEligibilityCriteria();
            critDto = EligibilityCriteriaDto.builder()
                    .id(c.getId())
                    .minCgpa(c.getMinCgpa())
                    .maxBacklogs(c.getMaxBacklogs())
                    .allowedBranches(c.getAllowedBranches())
                    .batchYear(c.getBatchYear())
                    .build();
        }

        List<HiringStepDto> stepDtos = company.getHiringSteps().stream()
                .map(s -> HiringStepDto.builder()
                        .id(s.getId())
                        .stepOrder(s.getStepOrder())
                        .title(s.getTitle())
                        .description(s.getDescription())
                        .date(s.getDate())
                        .build())
                .collect(Collectors.toList());

        return CompanyDto.builder()
                .id(company.getId())
                .name(company.getName())
                .logoUrl(company.getLogoUrl())
                .role(company.getRole())
                .location(company.getLocation())
                .packageCtc(company.getPackageCtc())
                .companyType(company.getCompanyType())
                .status(company.getStatus())
                .website(company.getWebsite())
                .description(company.getDescription())
                .eligibilityCriteria(critDto)
                .hiringSteps(stepDtos)
                .applicantCount(count)
                .createdAt(company.getCreatedAt())
                .updatedAt(company.getUpdatedAt())
                .build();
    }

    private ApplicationDto mapToApplicationDto(StudentApplication app) {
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
