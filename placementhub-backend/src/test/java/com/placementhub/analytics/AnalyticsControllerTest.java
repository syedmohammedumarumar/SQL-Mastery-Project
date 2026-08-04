package com.placementhub.analytics;

import com.placementhub.modules.analytics.controller.AnalyticsController;
import com.placementhub.modules.analytics.dto.DashboardStatsDto;
import com.placementhub.modules.analytics.dto.PackageDistributionDto;
import com.placementhub.modules.analytics.service.AnalyticsService;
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

import java.nio.charset.StandardCharsets;
import java.util.Collections;

import static org.mockito.BDDMockito.given;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@WebMvcTest(value = AnalyticsController.class, excludeAutoConfiguration = {SecurityAutoConfiguration.class})
@ActiveProfiles("test")
class AnalyticsControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @MockitoBean
    private AnalyticsService analyticsService;

    @MockitoBean
    private JwtTokenProvider jwtTokenProvider;

    @MockitoBean
    private UserDetailsService userDetailsService;

    @Test
    @WithMockUser(roles = "ADMIN")
    void getDashboardStats_ShouldReturnStats() throws Exception {
        DashboardStatsDto stats = DashboardStatsDto.builder()
                .totalStudents(100L)
                .placedStudents(75L)
                .unplacedStudents(25L)
                .placementRate(75.0)
                .averagePackage(12.5)
                .highestPackage(45.0)
                .build();

        given(analyticsService.getDashboardStats()).willReturn(stats);

        mockMvc.perform(get("/api/analytics/dashboard")
                        .contentType(MediaType.APPLICATION_JSON))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.success").value(true))
                .andExpect(jsonPath("$.data.totalStudents").value(100))
                .andExpect(jsonPath("$.data.placementRate").value(75.0));
    }

    @Test
    @WithMockUser(roles = "ADMIN")
    void getDepartmentStats_ShouldReturnList() throws Exception {
        given(analyticsService.getDepartmentStats()).willReturn(Collections.emptyList());

        mockMvc.perform(get("/api/analytics/department-stats")
                        .contentType(MediaType.APPLICATION_JSON))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.success").value(true));
    }

    @Test
    @WithMockUser(roles = "ADMIN")
    void getPackageDistribution_ShouldReturnList() throws Exception {
        PackageDistributionDto dto = PackageDistributionDto.builder()
                .rangeLabel("6-10 LPA")
                .studentCount(15L)
                .percentage(50.0)
                .build();

        given(analyticsService.getPackageDistribution()).willReturn(Collections.singletonList(dto));

        mockMvc.perform(get("/api/analytics/package-distribution")
                        .contentType(MediaType.APPLICATION_JSON))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.success").value(true))
                .andExpect(jsonPath("$.data[0].rangeLabel").value("6-10 LPA"))
                .andExpect(jsonPath("$.data[0].studentCount").value(15));
    }

    @Test
    @WithMockUser(roles = "ADMIN")
    void exportPlacementDataCsv_ShouldReturnFileStream() throws Exception {
        byte[] csvData = "ID,USN,Name,Email,Department\n1,1MS21CS001,John Doe,john@test.com,CSE\n".getBytes(StandardCharsets.UTF_8);
        given(analyticsService.exportPlacementDataCsv()).willReturn(csvData);

        mockMvc.perform(get("/api/analytics/export/csv"))
                .andExpect(status().isOk())
                .andExpect(header().string("Content-Disposition", "attachment; filename=\"placement_report.csv\""))
                .andExpect(content().contentType("text/csv"));
    }
}
