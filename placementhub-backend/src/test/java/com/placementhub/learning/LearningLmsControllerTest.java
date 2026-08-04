package com.placementhub.learning;

import com.placementhub.modules.learning.controller.LearningLmsController;
import com.placementhub.modules.learning.dto.RoadmapDto;
import com.placementhub.modules.learning.service.LearningLmsService;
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

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.BDDMockito.given;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@WebMvcTest(value = LearningLmsController.class, excludeAutoConfiguration = {SecurityAutoConfiguration.class})
@ActiveProfiles("test")
class LearningLmsControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @MockitoBean
    private LearningLmsService lmsService;

    @MockitoBean
    private JwtTokenProvider jwtTokenProvider;

    @MockitoBean
    private UserDetailsService userDetailsService;

    @Test
    @WithMockUser
    void getAllRoadmaps_ShouldReturnList() throws Exception {
        RoadmapDto roadmap = RoadmapDto.builder()
                .id(1L)
                .title("Data Structures & Algorithms Track")
                .category("DSA")
                .description("Master Arrays, Trees, Graphs, and Dynamic Programming")
                .progressPercentage(40.0)
                .build();

        given(lmsService.getAllRoadmaps(any(), any())).willReturn(Collections.singletonList(roadmap));

        mockMvc.perform(get("/api/roadmaps")
                        .contentType(MediaType.APPLICATION_JSON))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.success").value(true))
                .andExpect(jsonPath("$.data[0].title").value("Data Structures & Algorithms Track"))
                .andExpect(jsonPath("$.data[0].category").value("DSA"));
    }
}
