package com.placementhub.reports;

import com.placementhub.modules.reports.controller.ReportController;
import com.placementhub.modules.reports.dto.CompanyReportSummaryDto;
import com.placementhub.modules.reports.service.ReportService;
import com.placementhub.security.JwtTokenProvider;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.autoconfigure.security.servlet.SecurityAutoConfiguration;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.http.MediaType;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.test.context.support.WithMockUser;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.test.web.servlet.MockMvc;

import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.BDDMockito.given;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@WebMvcTest(value = ReportController.class, excludeAutoConfiguration = {SecurityAutoConfiguration.class})
@ActiveProfiles("test")
class ReportControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @MockitoBean
    private ReportService reportService;

    @MockitoBean
    private JwtTokenProvider jwtTokenProvider;

    @MockitoBean
    private UserDetailsService userDetailsService;

    @Test
    @WithMockUser(roles = "ADMIN")
    void getCompanyReportSummary_ShouldReturnSummary() throws Exception {
        CompanyReportSummaryDto summary = CompanyReportSummaryDto.builder()
                .companyId(1L)
                .companyName("TCS Ninja")
                .role("Systems Engineer")
                .packageCtc(7.0)
                .totalApplicants(150L)
                .shortlistedCount(40L)
                .selectedCount(15L)
                .rejectedCount(25L)
                .build();

        given(reportService.getCompanyReportSummary(eq(1L))).willReturn(summary);

        mockMvc.perform(get("/api/reports/company/1/summary")
                        .contentType(MediaType.APPLICATION_JSON))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.success").value(true))
                .andExpect(jsonPath("$.data.companyName").value("TCS Ninja"))
                .andExpect(jsonPath("$.data.selectedCount").value(15));
    }

    @Test
    @WithMockUser
    void generateStudentSummaryPdf_ShouldReturnPdfStream() throws Exception {
        byte[] pdfData = "%PDF-1.4 Mock PDF Content".getBytes();
        given(reportService.generateStudentSummaryPdf(eq(1L))).willReturn(pdfData);

        mockMvc.perform(get("/api/reports/student/1/pdf"))
                .andExpect(status().isOk())
                .andExpect(header().string("Content-Disposition", "attachment; filename=\"student_summary_1.pdf\""))
                .andExpect(content().contentType(MediaType.APPLICATION_PDF));
    }
}
