package com.placementhub.modules.reports.service;

import com.placementhub.exception.ResourceNotFoundException;
import com.placementhub.modules.company.entity.Company;
import com.placementhub.modules.company.repository.CompanyRepository;
import com.placementhub.modules.company.repository.StudentApplicationRepository;
import com.placementhub.modules.reports.dto.CompanyReportSummaryDto;
import com.placementhub.modules.student.entity.StudentProfile;
import com.placementhub.modules.student.repository.StudentRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.nio.charset.StandardCharsets;

@Service
public class ReportServiceImpl implements ReportService {

    private static final Logger log = LoggerFactory.getLogger(ReportServiceImpl.class);

    private final CompanyRepository companyRepository;
    private final StudentApplicationRepository applicationRepository;
    private final StudentRepository studentRepository;

    public ReportServiceImpl(
            CompanyRepository companyRepository,
            StudentApplicationRepository applicationRepository,
            StudentRepository studentRepository
    ) {
        this.companyRepository = companyRepository;
        this.applicationRepository = applicationRepository;
        this.studentRepository = studentRepository;
    }

    @Override
    @Transactional(readOnly = true)
    public CompanyReportSummaryDto getCompanyReportSummary(Long companyId) {
        Company company = companyRepository.findById(companyId)
                .orElseThrow(() -> new ResourceNotFoundException("Company", "id", companyId));

        long totalApps = applicationRepository.countByCompanyId(companyId);
        long shortlisted = applicationRepository.countByCompanyIdAndStatus(companyId, "SHORTLISTED");
        long selected = applicationRepository.countByCompanyIdAndStatus(companyId, "SELECTED");
        long rejected = applicationRepository.countByCompanyIdAndStatus(companyId, "REJECTED");

        return CompanyReportSummaryDto.builder()
                .companyId(company.getId())
                .companyName(company.getName())
                .role(company.getRole())
                .packageCtc(company.getPackageCtc())
                .totalApplicants(totalApps)
                .shortlistedCount(shortlisted)
                .selectedCount(selected)
                .rejectedCount(rejected)
                .build();
    }

    @Override
    @Transactional(readOnly = true)
    public byte[] generateStudentSummaryPdf(Long studentId) {
        StudentProfile student = studentRepository.findById(studentId)
                .orElseThrow(() -> new ResourceNotFoundException("StudentProfile", "id", studentId));

        String studentName = student.getUser() != null ? student.getUser().getName() : "N/A";
        String email = student.getUser() != null ? student.getUser().getEmail() : "N/A";

        String pdfTextHeader = "%PDF-1.4\n" +
                "1 0 obj << /Type /Catalog /Pages 2 0 R >> endobj\n" +
                "2 0 obj << /Type /Pages /Kids [3 0 R] /Count 1 >> endobj\n" +
                "3 0 obj << /Type /Page /Parent 2 0 R /Resources << /Font << /F1 4 0 R >> >> /Contents 5 0 R >> endobj\n" +
                "4 0 obj << /Type /Font /Subtype /Type1 /BaseFont /Helvetica >> endobj\n" +
                "5 0 obj << /Length 200 >> stream\n" +
                "BT /F1 16 Tf 50 750 Td (PlacementHub Student Profile Summary) Tj ET\n" +
                "BT /F1 12 Tf 50 720 Td (Name: " + studentName + ") Tj ET\n" +
                "BT /F1 12 Tf 50 700 Td (USN: " + (student.getUsn() != null ? student.getUsn() : "N/A") + ") Tj ET\n" +
                "BT /F1 12 Tf 50 680 Td (Email: " + email + ") Tj ET\n" +
                "BT /F1 12 Tf 50 660 Td (Department: " + (student.getDepartment() != null ? student.getDepartment() : "N/A") + ") Tj ET\n" +
                "BT /F1 12 Tf 50 640 Td (CGPA: " + (student.getCgpa() != null ? student.getCgpa() : "N/A") + ") Tj ET\n" +
                "BT /F1 12 Tf 50 620 Td (Placement Status: " + (student.getPlacementStatus() != null ? student.getPlacementStatus() : "UNPLACED") + ") Tj ET\n" +
                "endstream endobj\n" +
                "xref\n0 6\n0000000000 65535 f \n0000000009 00000 n \n0000000058 00000 n \n0000000115 00000 n \n0000000214 00000 n \n0000000287 00000 n \n" +
                "trailer << /Size 6 /Root 1 0 R >>\nstartxref\n550\n%%EOF";

        log.info("Generated PDF report card for student USN {}", student.getUsn());
        return pdfTextHeader.getBytes(StandardCharsets.UTF_8);
    }
}
