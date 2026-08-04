package com.placementhub.calendar;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.placementhub.modules.calendar.controller.PlacementCalendarController;
import com.placementhub.modules.calendar.dto.PlacementEventDto;
import com.placementhub.modules.calendar.dto.PlacementEventRequest;
import com.placementhub.modules.calendar.service.PlacementCalendarService;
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

import java.time.LocalDateTime;
import java.util.Collections;
import java.util.Set;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.anyInt;
import static org.mockito.BDDMockito.given;
import static org.springframework.security.test.web.servlet.request.SecurityMockMvcRequestPostProcessors.csrf;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@WebMvcTest(value = PlacementCalendarController.class, excludeAutoConfiguration = {SecurityAutoConfiguration.class})
@ActiveProfiles("test")
class PlacementCalendarControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @MockitoBean
    private PlacementCalendarService calendarService;

    @MockitoBean
    private JwtTokenProvider jwtTokenProvider;

    @MockitoBean
    private UserDetailsService userDetailsService;

    @Test
    @WithMockUser
    void getUpcomingEvents_ShouldReturnList() throws Exception {
        PlacementEventDto event = PlacementEventDto.builder()
                .id(1L)
                .title("Google Online Assessment")
                .eventType("Drive")
                .companyName("Google")
                .eventDate(LocalDateTime.now().plusDays(2))
                .venue("Online Lab 3")
                .targetBatch(2025)
                .targetBranches(Set.of("Computer Science", "Information Science"))
                .build();

        given(calendarService.getUpcomingEvents(anyInt())).willReturn(Collections.singletonList(event));

        mockMvc.perform(get("/api/calendar/upcoming")
                        .contentType(MediaType.APPLICATION_JSON))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.success").value(true))
                .andExpect(jsonPath("$.data[0].title").value("Google Online Assessment"))
                .andExpect(jsonPath("$.data[0].companyName").value("Google"));
    }

    @Test
    @WithMockUser(roles = "ADMIN")
    void createEvent_ShouldReturnCreatedEvent() throws Exception {
        LocalDateTime futureDate = LocalDateTime.now().plusDays(5);

        PlacementEventRequest request = PlacementEventRequest.builder()
                .title("Amazon Technical Interview Round 1")
                .eventType("Interview")
                .companyName("Amazon")
                .eventDate(futureDate)
                .venue("Virtual Meeting")
                .targetBatch(2025)
                .targetBranches(Set.of("Computer Science"))
                .description("Technical round covering Data Structures & Algorithms")
                .build();

        PlacementEventDto createdDto = PlacementEventDto.builder()
                .id(2L)
                .title("Amazon Technical Interview Round 1")
                .eventType("Interview")
                .companyName("Amazon")
                .eventDate(futureDate)
                .venue("Virtual Meeting")
                .targetBatch(2025)
                .build();

        given(calendarService.createEvent(any(PlacementEventRequest.class))).willReturn(createdDto);

        mockMvc.perform(post("/api/calendar/events")
                        .with(csrf())
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.success").value(true))
                .andExpect(jsonPath("$.data.title").value("Amazon Technical Interview Round 1"))
                .andExpect(jsonPath("$.data.eventType").value("Interview"));
    }
}
