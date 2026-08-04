package com.placementhub.modules.company.service;

import com.placementhub.modules.company.dto.ApplicationDto;

import java.util.List;

public interface ApplicationManagementService {

    ApplicationDto getApplicationById(Long id);

    List<ApplicationDto> getApplicationsByStudentId(Long studentId);

    List<ApplicationDto> getApplicationsByCompanyId(Long companyId);

    ApplicationDto updateApplicationStatus(Long id, String status);

    List<ApplicationDto> bulkUpdateApplicationStatus(List<Long> applicationIds, String status);
}
