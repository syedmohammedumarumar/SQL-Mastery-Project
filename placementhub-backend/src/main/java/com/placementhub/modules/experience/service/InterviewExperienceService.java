package com.placementhub.modules.experience.service;

import com.placementhub.modules.experience.dto.InterviewExperienceDto;
import com.placementhub.modules.experience.dto.InterviewExperienceRequest;
import com.placementhub.payload.PagedResponse;

public interface InterviewExperienceService {

    PagedResponse<InterviewExperienceDto> getAllExperiences(
            int page,
            int size,
            String sortBy,
            String sortDir,
            String search,
            String companyName,
            String overallResult,
            String difficulty
    );

    InterviewExperienceDto getExperienceById(Long id);

    InterviewExperienceDto submitExperience(InterviewExperienceRequest request);

    InterviewExperienceDto approveExperience(Long id);

    void deleteExperience(Long id);
}
