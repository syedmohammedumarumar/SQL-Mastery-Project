package com.placementhub.modules.experience.repository;

import com.placementhub.modules.experience.entity.InterviewExperience;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface InterviewExperienceRepository extends JpaRepository<InterviewExperience, Long>, JpaSpecificationExecutor<InterviewExperience> {

    List<InterviewExperience> findByCompanyName(String companyName);

    List<InterviewExperience> findByApprovedTrue();
}
