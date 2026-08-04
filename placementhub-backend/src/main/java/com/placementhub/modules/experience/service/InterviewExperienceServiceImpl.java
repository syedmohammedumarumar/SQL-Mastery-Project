package com.placementhub.modules.experience.service;

import com.placementhub.constants.AppConstants;
import com.placementhub.exception.ResourceNotFoundException;
import com.placementhub.modules.experience.dto.InterviewExperienceDto;
import com.placementhub.modules.experience.dto.InterviewExperienceRequest;
import com.placementhub.modules.experience.entity.InterviewExperience;
import com.placementhub.modules.experience.repository.InterviewExperienceRepository;
import com.placementhub.payload.PagedResponse;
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

import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class InterviewExperienceServiceImpl implements InterviewExperienceService {

    private static final Logger log = LoggerFactory.getLogger(InterviewExperienceServiceImpl.class);

    private final InterviewExperienceRepository experienceRepository;

    public InterviewExperienceServiceImpl(InterviewExperienceRepository experienceRepository) {
        this.experienceRepository = experienceRepository;
    }

    @Override
    @Transactional(readOnly = true)
    public PagedResponse<InterviewExperienceDto> getAllExperiences(
            int page,
            int size,
            String sortBy,
            String sortDir,
            String search,
            String companyName,
            String overallResult,
            String difficulty
    ) {
        AppConstants.validatePageNumberAndSize(page, size);

        Sort sort = sortDir.equalsIgnoreCase(Sort.Direction.ASC.name()) ?
                Sort.by(sortBy).ascending() : Sort.by(sortBy).descending();

        Pageable pageable = PageRequest.of(page, size, sort);

        Specification<InterviewExperience> spec = (root, query, cb) -> {
            List<Predicate> predicates = new ArrayList<>();

            if (StringUtils.hasText(search)) {
                String pattern = "%" + search.toLowerCase() + "%";
                Predicate studentPred = cb.like(cb.lower(root.get("studentName")), pattern);
                Predicate companyPred = cb.like(cb.lower(root.get("companyName")), pattern);
                Predicate rolePred = cb.like(cb.lower(root.get("role")), pattern);
                predicates.add(cb.or(studentPred, companyPred, rolePred));
            }

            if (StringUtils.hasText(companyName)) {
                predicates.add(cb.equal(cb.lower(root.get("companyName")), companyName.toLowerCase()));
            }

            if (StringUtils.hasText(overallResult)) {
                predicates.add(cb.equal(cb.lower(root.get("overallResult")), overallResult.toLowerCase()));
            }

            if (StringUtils.hasText(difficulty)) {
                predicates.add(cb.equal(cb.lower(root.get("difficulty")), difficulty.toLowerCase()));
            }

            return cb.and(predicates.toArray(new Predicate[0]));
        };

        Page<InterviewExperience> pageResult = experienceRepository.findAll(spec, pageable);

        List<InterviewExperienceDto> content = pageResult.getContent().stream()
                .map(this::mapToDto)
                .collect(Collectors.toList());

        return PagedResponse.of(
                content,
                pageResult.getNumber(),
                pageResult.getSize(),
                pageResult.getTotalElements(),
                pageResult.getTotalPages(),
                pageResult.isLast()
        );
    }

    @Override
    @Transactional(readOnly = true)
    public InterviewExperienceDto getExperienceById(Long id) {
        InterviewExperience experience = experienceRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("InterviewExperience", "id", id));
        return mapToDto(experience);
    }

    @Override
    @Transactional
    public InterviewExperienceDto submitExperience(InterviewExperienceRequest request) {
        InterviewExperience experience = InterviewExperience.builder()
                .studentName(request.getStudentName())
                .companyName(request.getCompanyName())
                .role(request.getRole())
                .packageOffered(request.getPackageOffered())
                .difficulty(request.getDifficulty())
                .overallResult(request.getOverallResult())
                .summary(request.getSummary())
                .roundDetailsJson(request.getRoundDetailsJson())
                .approved(true)
                .build();

        InterviewExperience saved = experienceRepository.save(experience);
        log.info("Interview experience submitted by {} for company: {}", saved.getStudentName(), saved.getCompanyName());
        return mapToDto(saved);
    }

    @Override
    @Transactional
    public InterviewExperienceDto approveExperience(Long id) {
        InterviewExperience experience = experienceRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("InterviewExperience", "id", id));

        experience.setApproved(true);
        InterviewExperience saved = experienceRepository.save(experience);
        log.info("Interview experience ID {} approved by admin", id);
        return mapToDto(saved);
    }

    @Override
    @Transactional
    public void deleteExperience(Long id) {
        InterviewExperience experience = experienceRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("InterviewExperience", "id", id));
        experienceRepository.delete(experience);
        log.info("Interview experience ID {} deleted", id);
    }

    private InterviewExperienceDto mapToDto(InterviewExperience exp) {
        return InterviewExperienceDto.builder()
                .id(exp.getId())
                .studentName(exp.getStudentName())
                .companyName(exp.getCompanyName())
                .role(exp.getRole())
                .packageOffered(exp.getPackageOffered())
                .difficulty(exp.getDifficulty())
                .overallResult(exp.getOverallResult())
                .summary(exp.getSummary())
                .roundDetailsJson(exp.getRoundDetailsJson())
                .approved(exp.isApproved())
                .createdAt(exp.getCreatedAt())
                .updatedAt(exp.getUpdatedAt())
                .build();
    }
}
