package com.placementhub.modules.notification.service;

import jakarta.mail.internet.MimeMessage;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.mail.javamail.MimeMessageHelper;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class EmailServiceImpl implements EmailService {

    private static final Logger log = LoggerFactory.getLogger(EmailServiceImpl.class);

    @Autowired(required = false)
    private JavaMailSender mailSender;

    public EmailServiceImpl() {
    }

    public EmailServiceImpl(JavaMailSender mailSender) {
        this.mailSender = mailSender;
    }

    @Override
    @Async
    public void sendWelcomeEmail(String toEmail, String studentName) {
        String subject = "Welcome to PlacementHub Platform!";
        String htmlContent = "<div style='font-family: Arial, sans-serif; padding: 20px; color: #333;'>"
                + "<h2 style='color: #4F46E5;'>Welcome to PlacementHub, " + studentName + "!</h2>"
                + "<p>Your student profile account has been created successfully.</p>"
                + "<p>You can now log in, build your profile, upload your resume, and apply to active placement drives.</p>"
                + "<br/><p>Best regards,<br/>Placement & Training Cell</p>"
                + "</div>";

        sendHtmlEmail(toEmail, subject, htmlContent);
    }

    @Override
    @Async
    public void sendPasswordResetEmail(String toEmail, String resetToken) {
        String subject = "Password Reset Request - PlacementHub";
        String htmlContent = "<div style='font-family: Arial, sans-serif; padding: 20px; color: #333;'>"
                + "<h2 style='color: #E11D48;'>Password Reset Request</h2>"
                + "<p>We received a request to reset your PlacementHub account password.</p>"
                + "<p>Use the following security token to reset your password:</p>"
                + "<div style='background: #F3F4F6; padding: 12px; font-weight: bold; font-size: 18px; letter-spacing: 2px;'>" + resetToken + "</div>"
                + "<p>If you did not request this, please ignore this email.</p>"
                + "</div>";

        sendHtmlEmail(toEmail, subject, htmlContent);
    }

    @Override
    @Async
    public void sendApplicationConfirmationEmail(String toEmail, String studentName, String companyName, String role) {
        String subject = "Application Confirmed: " + companyName + " (" + role + ")";
        String htmlContent = "<div style='font-family: Arial, sans-serif; padding: 20px; color: #333;'>"
                + "<h2 style='color: #10B981;'>Drive Application Submitted!</h2>"
                + "<p>Hi " + studentName + ",</p>"
                + "<p>Your application for <strong>" + companyName + "</strong> (" + role + ") has been submitted successfully.</p>"
                + "<p>Keep checking your PlacementHub dashboard and calendar for test dates and interview schedules.</p>"
                + "</div>";

        sendHtmlEmail(toEmail, subject, htmlContent);
    }

    @Override
    @Async
    public void sendBroadcastEmail(List<String> recipientEmails, String subject, String message) {
        if (recipientEmails == null || recipientEmails.isEmpty()) {
            return;
        }

        String htmlContent = "<div style='font-family: Arial, sans-serif; padding: 20px; color: #333;'>"
                + "<h2 style='color: #4F46E5;'>Placement Cell Notice: " + subject + "</h2>"
                + "<p>" + message + "</p>"
                + "<br/><p>Placement & Training Cell</p>"
                + "</div>";

        for (String email : recipientEmails) {
            sendHtmlEmail(email, subject, htmlContent);
        }
    }

    private void sendHtmlEmail(String toEmail, String subject, String htmlContent) {
        if (mailSender == null) {
            log.info("[SIMULATED EMAIL] To: {} | Subject: {}", toEmail, subject);
            return;
        }

        try {
            MimeMessage mimeMessage = mailSender.createMimeMessage();
            MimeMessageHelper helper = new MimeMessageHelper(mimeMessage, true, "UTF-8");
            helper.setTo(toEmail);
            helper.setSubject(subject);
            helper.setText(htmlContent, true);
            mailSender.send(mimeMessage);
            log.info("Email successfully sent to: {} | Subject: {}", toEmail, subject);
        } catch (Exception e) {
            log.warn("Failed to send email to {}: {}. Logging simulated output instead.", toEmail, e.getMessage());
            log.info("[SIMULATED EMAIL LOG] To: {} | Subject: {}", toEmail, subject);
        }
    }
}
