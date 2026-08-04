package com.placementhub.company;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.placementhub.enums.CompanyType;
import com.placementhub.modules.company.controller.CompanyController;
import com.placementhub.modules.company.dto.CompanyDto;
import com.placementhub.modules.company.dto.CompanyRequest;
import com.placementhub.modules.company.dto.EligibilityCriteriaDto;
import com.placementhub.modules.company.service.CompanyService;
import com.placementhub.payload.PagedResponse;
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

import java.util.Collections;
import java.util.Set;

import static org.mockito.ArgumentMatchers.*;
import static org.mockito.BDDMockito.given;
import static org.springframework.security.test.web.servlet.request.SecurityMockMvcRequestPostProcessors.csrf;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@WebMvcTest(value = CompanyController.class, excludeAutoConfiguration = {SecurityAutoConfiguration.class})
@ActiveProfiles("test")
class CompanyControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @MockitoBean
    private CompanyService companyService;

    @MockitoBean
    private JwtTokenProvider jwtTokenProvider;

    @MockitoBean
    private UserDetailsService userDetailsService;

    @Test
    @WithMockUser
    void getAllCompanies_ShouldReturnPagedResponse() throws Exception {
        CompanyDto company = CompanyDto.builder()
                .id(1L)
                .name("Google")
                .role("Software Engineer")
                .location("Bangalore")
                .packageCtc(30.0)
                .companyType(CompanyType.PRODUCT)
                .status("Active")
                .build();

        PagedResponse<CompanyDto> pagedResponse = PagedResponse.of(
                Collections.singletonList(company),
                0, 10, 1L, 1, true
        );

        given(companyService.getAllCompanies(
                anyInt(), anyInt(), anyString(), anyString(), any(), any(), any(), any(), any()
        )).willReturn(pagedResponse);

        mockMvc.perform(get("/api/companies")
                        .contentType(MediaType.APPLICATION_JSON))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.content[0].name").value("Google"))
                .andExpect(jsonPath("$.content[0].role").value("Software Engineer"));
    }

    @Test
    @WithMockUser(roles = "ADMIN")
    void createCompany_ShouldReturnCreatedDrive() throws Exception {
        EligibilityCriteriaDto criteria = EligibilityCriteriaDto.builder()
                .minCgpa(7.5)
                .maxBacklogs(0)
                .allowedBranches(Set.of("Computer Science", "Information Science"))
                .batchYear(2025)
                .build();

        CompanyRequest request = CompanyRequest.builder()
                .name("Amazon")
                .role("SDE-1")
                .location("Hyderabad")
                .packageCtc(28.0)
                .companyType(CompanyType.PRODUCT)
                .status("Active")
                .eligibilityCriteria(criteria)
                .build();

        CompanyDto createdDto = CompanyDto.builder()
                .id(2L)
                .name("Amazon")
                .role("SDE-1")
                .packageCtc(28.0)
                .companyType(CompanyType.PRODUCT)
                .status("Active")
                .eligibilityCriteria(criteria)
                .build();

        given(companyService.createCompany(any(CompanyRequest.class))).willReturn(createdDto);

        mockMvc.perform(post("/api/companies")
                        .with(csrf())
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.success").value(true))
                .andExpect(jsonPath("$.data.name").value("Amazon"))
                .andExpect(jsonPath("$.data.packageCtc").value(28.0));
    }
}
