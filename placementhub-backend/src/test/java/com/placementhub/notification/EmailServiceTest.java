package com.placementhub.notification;

import com.placementhub.modules.notification.service.EmailService;
import com.placementhub.modules.notification.service.EmailServiceImpl;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.mail.javamail.JavaMailSender;

import java.util.Collections;

import static org.junit.jupiter.api.Assertions.assertDoesNotThrow;

class EmailServiceTest {

    private EmailService emailService;

    @BeforeEach
    void setUp() {
        // Test with null JavaMailSender to verify simulation fallback handling
        emailService = new EmailServiceImpl(null);
    }

    @Test
    void sendWelcomeEmail_ShouldNotThrowException() {
        assertDoesNotThrow(() -> emailService.sendWelcomeEmail("test@placementhub.com", "John Doe"));
    }

    @Test
    void sendPasswordResetEmail_ShouldNotThrowException() {
        assertDoesNotThrow(() -> emailService.sendPasswordResetEmail("test@placementhub.com", "reset-token-12345"));
    }

    @Test
    void sendApplicationConfirmationEmail_ShouldNotThrowException() {
        assertDoesNotThrow(() -> emailService.sendApplicationConfirmationEmail("test@placementhub.com", "Jane Doe", "Google", "Software Engineer"));
    }

    @Test
    void sendBroadcastEmail_ShouldNotThrowException() {
        assertDoesNotThrow(() -> emailService.sendBroadcastEmail(Collections.singletonList("test@placementhub.com"), "Mass Notice", "Placement drive starts tomorrow"));
    }
}
