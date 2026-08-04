package com.placementhub.modules.company.service;

import com.placementhub.enums.CompanyType;
import com.placementhub.modules.company.dto.ApplicationDto;
import com.placementhub.modules.company.dto.CompanyDto;
import com.placementhub.modules.company.dto.CompanyRequest;
import com.placementhub.payload.PagedResponse;

import java.util.List;

public interface CompanyService {

    PagedResponse<CompanyDto> getAllCompanies(
            int page,
            int size,
            String sortBy,
            String sortDir,
            String search,
            CompanyType companyType,
            String status,
            Double minPackage,
            String department
    );

    CompanyDto getCompanyById(Long id);

    CompanyDto createCompany(CompanyRequest request);

    CompanyDto updateCompany(Long id, CompanyRequest request);

    void deleteCompany(Long id);

    ApplicationDto applyToCompany(Long studentUserId, Long companyId);

    List<ApplicationDto> getCompanyApplications(Long companyId);

    List<ApplicationDto> getMyApplications(Long studentUserId);
}
