package com.placementhub.modules.notification.service;

import java.util.List;

public interface EmailService {

    void sendWelcomeEmail(String toEmail, String studentName);

    void sendPasswordResetEmail(String toEmail, String resetToken);

    void sendApplicationConfirmationEmail(String toEmail, String studentName, String companyName, String role);

    void sendBroadcastEmail(List<String> recipientEmails, String subject, String message);
}
