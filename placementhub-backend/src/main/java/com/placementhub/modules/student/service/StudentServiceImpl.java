package com.placementhub.modules.student.service;

import com.placementhub.constants.AppConstants;
import com.placementhub.enums.PlacementStatus;
import com.placementhub.exception.DuplicateResourceException;
import com.placementhub.exception.ResourceNotFoundException;
import com.placementhub.modules.auth.entity.User;
import com.placementhub.modules.auth.repository.UserRepository;
import com.placementhub.modules.student.dto.StudentDto;
import com.placementhub.modules.student.dto.StudentUpdateRequest;
import com.placementhub.modules.student.entity.StudentProfile;
import com.placementhub.modules.student.repository.StudentRepository;
import com.placementhub.payload.PagedResponse;
import com.placementhub.storage.FileStorageService;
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
import org.springframework.web.multipart.MultipartFile;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
public class StudentServiceImpl implements StudentService {

    private static final Logger log = LoggerFactory.getLogger(StudentServiceImpl.class);

    private final StudentRepository studentRepository;
    private final UserRepository userRepository;
    private final FileStorageService fileStorageService;

    public StudentServiceImpl(
            StudentRepository studentRepository,
            UserRepository userRepository,
            FileStorageService fileStorageService
    ) {
        this.studentRepository = studentRepository;
        this.userRepository = userRepository;
        this.fileStorageService = fileStorageService;
    }

    @Override
    @Transactional(readOnly = true)
    public PagedResponse<StudentDto> getAllStudents(
            int page,
            int size,
            String sortBy,
            String sortDir,
            String search,
            String department,
            PlacementStatus status,
            Double minCgpa,
            Double maxCgpa,
            Integer batch
    ) {
        AppConstants.validatePageNumberAndSize(page, size);

        Sort sort = sortDir.equalsIgnoreCase(Sort.Direction.ASC.name()) ?
                Sort.by(sortBy).ascending() : Sort.by(sortBy).descending();

        Pageable pageable = PageRequest.of(page, size, sort);

        Specification<StudentProfile> spec = (root, query, cb) -> {
            List<Predicate> predicates = new ArrayList<>();

            if (StringUtils.hasText(search)) {
                String searchPattern = "%" + search.toLowerCase() + "%";
                Predicate usnPredicate = cb.like(cb.lower(root.get("usn")), searchPattern);
                Predicate namePredicate = cb.like(cb.lower(root.join("user").get("name")), searchPattern);
                Predicate emailPredicate = cb.like(cb.lower(root.join("user").get("email")), searchPattern);
                predicates.add(cb.or(usnPredicate, namePredicate, emailPredicate));
            }

            if (StringUtils.hasText(department)) {
                predicates.add(cb.equal(root.get("department"), department));
            }

            if (status != null) {
                predicates.add(cb.equal(root.get("placementStatus"), status));
            }

            if (minCgpa != null) {
                predicates.add(cb.greaterThanOrEqualTo(root.get("cgpa"), minCgpa));
            }

            if (maxCgpa != null) {
                predicates.add(cb.lessThanOrEqualTo(root.get("cgpa"), maxCgpa));
            }

            if (batch != null) {
                predicates.add(cb.equal(root.get("batch"), batch));
            }

            return cb.and(predicates.toArray(new Predicate[0]));
        };

        Page<StudentProfile> studentPage = studentRepository.findAll(spec, pageable);

        List<StudentDto> content = studentPage.getContent().stream()
                .map(this::mapToDto)
                .collect(Collectors.toList());

        return PagedResponse.of(
                content,
                studentPage.getNumber(),
                studentPage.getSize(),
                studentPage.getTotalElements(),
                studentPage.getTotalPages(),
                studentPage.isLast()
        );
    }

    @Override
    @Transactional(readOnly = true)
    public StudentDto getStudentById(Long id) {
        StudentProfile student = studentRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("StudentProfile", "id", id));
        return mapToDto(student);
    }

    @Override
    @Transactional(readOnly = true)
    public StudentDto getStudentByUserId(Long userId) {
        StudentProfile student = studentRepository.findByUserId(userId)
                .orElseThrow(() -> new ResourceNotFoundException("StudentProfile", "userId", userId));
        return mapToDto(student);
    }

    @Override
    @Transactional
    public StudentDto updateMyProfile(Long userId, StudentUpdateRequest request) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User", "id", userId));

        StudentProfile profile = studentRepository.findByUserId(userId)
                .orElseGet(() -> StudentProfile.builder().user(user).build());

        if (profile.getId() != null && studentRepository.existsByUsnAndIdNot(request.getUsn(), profile.getId())) {
            throw new DuplicateResourceException("Student profile already exists with USN: " + request.getUsn());
        } else if (profile.getId() == null && studentRepository.existsByUsn(request.getUsn())) {
            throw new DuplicateResourceException("Student profile already exists with USN: " + request.getUsn());
        }

        profile.setUsn(request.getUsn());
        profile.setDepartment(request.getDepartment());
        profile.setBatch(request.getBatch());
        profile.setCgpa(request.getCgpa());
        profile.setBacklogs(request.getBacklogs());
        profile.setPhone(request.getPhone());
        if (request.getSkills() != null) {
            profile.setSkills(request.getSkills());
        }
        if (request.getPlacementStatus() != null) {
            profile.setPlacementStatus(request.getPlacementStatus());
        }
        if (request.getCompanyPlaced() != null) {
            profile.setCompanyPlaced(request.getCompanyPlaced());
        }

        StudentProfile saved = studentRepository.save(profile);
        log.info("Student profile updated successfully for user ID: {}", userId);
        return mapToDto(saved);
    }

    @Override
    @Transactional
    public StudentDto updateStudentByAdmin(Long studentId, StudentUpdateRequest request) {
        StudentProfile profile = studentRepository.findById(studentId)
                .orElseThrow(() -> new ResourceNotFoundException("StudentProfile", "id", studentId));

        if (studentRepository.existsByUsnAndIdNot(request.getUsn(), studentId)) {
            throw new DuplicateResourceException("Student profile already exists with USN: " + request.getUsn());
        }

        profile.setUsn(request.getUsn());
        profile.setDepartment(request.getDepartment());
        profile.setBatch(request.getBatch());
        profile.setCgpa(request.getCgpa());
        profile.setBacklogs(request.getBacklogs());
        profile.setPhone(request.getPhone());
        if (request.getSkills() != null) {
            profile.setSkills(request.getSkills());
        }
        if (request.getPlacementStatus() != null) {
            profile.setPlacementStatus(request.getPlacementStatus());
        }
        profile.setCompanyPlaced(request.getCompanyPlaced());

        StudentProfile saved = studentRepository.save(profile);
        log.info("Student profile updated by admin for student ID: {}", studentId);
        return mapToDto(saved);
    }

    @Override
    @Transactional
    public StudentDto uploadResume(Long userId, MultipartFile file) {
        StudentProfile profile = studentRepository.findByUserId(userId)
                .orElseThrow(() -> new ResourceNotFoundException("StudentProfile", "userId", userId));

        if (StringUtils.hasText(profile.getResumePublicId())) {
            fileStorageService.deleteFile(profile.getResumePublicId());
        }

        Map<String, String> uploadResult = fileStorageService.uploadResume(file, profile.getUsn());
        profile.setResumeUrl(uploadResult.get("url"));
        profile.setResumePublicId(uploadResult.get("publicId"));

        StudentProfile saved = studentRepository.save(profile);
        log.info("Resume uploaded successfully for student USN: {}", profile.getUsn());
        return mapToDto(saved);
    }

    @Override
    @Transactional
    public void deleteStudent(Long studentId) {
        StudentProfile profile = studentRepository.findById(studentId)
                .orElseThrow(() -> new ResourceNotFoundException("StudentProfile", "id", studentId));

        if (StringUtils.hasText(profile.getResumePublicId())) {
            fileStorageService.deleteFile(profile.getResumePublicId());
        }

        studentRepository.delete(profile);
        log.info("Student profile deleted successfully with ID: {}", studentId);
    }

    private StudentDto mapToDto(StudentProfile student) {
        User user = student.getUser();
        return StudentDto.builder()
                .id(student.getId())
                .userId(user != null ? user.getId() : null)
                .name(user != null ? user.getName() : null)
                .email(user != null ? user.getEmail() : null)
                .usn(student.getUsn())
                .department(student.getDepartment())
                .batch(student.getBatch())
                .cgpa(student.getCgpa())
                .backlogs(student.getBacklogs())
                .phone(student.getPhone())
                .skills(student.getSkills())
                .placementStatus(student.getPlacementStatus())
                .companyPlaced(student.getCompanyPlaced())
                .resumeUrl(student.getResumeUrl())
                .createdAt(student.getCreatedAt())
                .updatedAt(student.getUpdatedAt())
                .build();
    }
}
