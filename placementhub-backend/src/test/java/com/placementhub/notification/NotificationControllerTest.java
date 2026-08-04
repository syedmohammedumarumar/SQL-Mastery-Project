package com.placementhub.notification;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.placementhub.enums.NotificationType;
import com.placementhub.modules.notification.controller.NotificationController;
import com.placementhub.modules.notification.dto.BroadcastRequest;
import com.placementhub.modules.notification.dto.NotificationDto;
import com.placementhub.modules.notification.service.NotificationService;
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
import static org.mockito.BDDMockito.willDoNothing;
import static org.springframework.security.test.web.servlet.request.SecurityMockMvcRequestPostProcessors.csrf;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@WebMvcTest(value = NotificationController.class, excludeAutoConfiguration = {SecurityAutoConfiguration.class})
@ActiveProfiles("test")
class NotificationControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @MockitoBean
    private NotificationService notificationService;

    @MockitoBean
    private JwtTokenProvider jwtTokenProvider;

    @MockitoBean
    private UserDetailsService userDetailsService;

    @Test
    @WithMockUser
    void getMyNotifications_ShouldReturnList() throws Exception {
        NotificationDto dto = NotificationDto.builder()
                .id(1L)
                .title("New Drive Alert")
                .message("Google drive is now open")
                .type(NotificationType.DRIVE_UPDATE)
                .isRead(false)
                .build();

        given(notificationService.getUserNotifications(any())).willReturn(Collections.singletonList(dto));

        mockMvc.perform(get("/api/notifications")
                        .contentType(MediaType.APPLICATION_JSON))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.success").value(true))
                .andExpect(jsonPath("$.data[0].title").value("New Drive Alert"));
    }

    @Test
    @WithMockUser(roles = "ADMIN")
    void broadcastNotification_ShouldSucceed() throws Exception {
        BroadcastRequest request = BroadcastRequest.builder()
                .title("Important Announcement")
                .message("Campus recruitment starts tomorrow")
                .type(NotificationType.INFO)
                .build();

        willDoNothing().given(notificationService).broadcastNotification(any(BroadcastRequest.class));

        mockMvc.perform(post("/api/notifications/broadcast")
                        .with(csrf())
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.success").value(true))
                .andExpect(jsonPath("$.message").value("Broadcast notification sent successfully"));
    }
}
