package com.placementhub.company;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.placementhub.modules.company.controller.ApplicationController;
import com.placementhub.modules.company.dto.ApplicationDto;
import com.placementhub.modules.company.dto.ApplicationStatusUpdateRequest;
import com.placementhub.modules.company.dto.BulkStatusUpdateRequest;
import com.placementhub.modules.company.service.ApplicationManagementService;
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

import java.util.Arrays;
import java.util.Collections;
import java.util.List;

import static org.mockito.ArgumentMatchers.*;
import static org.mockito.BDDMockito.given;
import static org.springframework.security.test.web.servlet.request.SecurityMockMvcRequestPostProcessors.csrf;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.put;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@WebMvcTest(value = ApplicationController.class, excludeAutoConfiguration = {SecurityAutoConfiguration.class})
@ActiveProfiles("test")
class ApplicationControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @MockitoBean
    private ApplicationManagementService applicationService;

    @MockitoBean
    private JwtTokenProvider jwtTokenProvider;

    @MockitoBean
    private UserDetailsService userDetailsService;

    @Test
    @WithMockUser
    void getApplicationsByStudentId_ShouldReturnList() throws Exception {
        ApplicationDto dto = ApplicationDto.builder()
                .id(10L)
                .status("APPLIED")
                .build();

        given(applicationService.getApplicationsByStudentId(eq(1L)))
                .willReturn(Collections.singletonList(dto));

        mockMvc.perform(get("/api/applications/student/1")
                        .contentType(MediaType.APPLICATION_JSON))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.success").value(true))
                .andExpect(jsonPath("$.data[0].id").value(10L))
                .andExpect(jsonPath("$.data[0].status").value("APPLIED"));
    }

    @Test
    @WithMockUser(roles = "ADMIN")
    void updateApplicationStatus_ShouldReturnUpdatedDto() throws Exception {
        ApplicationStatusUpdateRequest request = ApplicationStatusUpdateRequest.builder()
                .status("SHORTLISTED")
                .build();

        ApplicationDto updatedDto = ApplicationDto.builder()
                .id(10L)
                .status("SHORTLISTED")
                .build();

        given(applicationService.updateApplicationStatus(eq(10L), eq("SHORTLISTED")))
                .willReturn(updatedDto);

        mockMvc.perform(put("/api/applications/10/status")
                        .with(csrf())
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.success").value(true))
                .andExpect(jsonPath("$.data.status").value("SHORTLISTED"));
    }

    @Test
    @WithMockUser(roles = "ADMIN")
    void bulkUpdateApplicationStatus_ShouldReturnList() throws Exception {
        BulkStatusUpdateRequest request = BulkStatusUpdateRequest.builder()
                .applicationIds(Arrays.asList(10L, 11L))
                .status("SELECTED")
                .build();

        List<ApplicationDto> updatedList = Arrays.asList(
                ApplicationDto.builder().id(10L).status("SELECTED").build(),
                ApplicationDto.builder().id(11L).status("SELECTED").build()
        );

        given(applicationService.bulkUpdateApplicationStatus(anyList(), eq("SELECTED")))
                .willReturn(updatedList);

        mockMvc.perform(put("/api/applications/bulk-status")
                        .with(csrf())
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.success").value(true))
                .andExpect(jsonPath("$.data[0].status").value("SELECTED"))
                .andExpect(jsonPath("$.data[1].status").value("SELECTED"));
    }
}
