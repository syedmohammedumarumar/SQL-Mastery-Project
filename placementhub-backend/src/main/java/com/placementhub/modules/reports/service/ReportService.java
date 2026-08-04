package com.placementhub.modules.reports.service;

import com.placementhub.modules.reports.dto.CompanyReportSummaryDto;

public interface ReportService {

    CompanyReportSummaryDto getCompanyReportSummary(Long companyId);

    byte[] generateStudentSummaryPdf(Long studentId);
}
