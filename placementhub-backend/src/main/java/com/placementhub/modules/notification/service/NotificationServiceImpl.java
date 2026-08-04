package com.placementhub.modules.notification.service;

import com.placementhub.exception.ResourceNotFoundException;
import com.placementhub.modules.auth.entity.User;
import com.placementhub.modules.auth.repository.UserRepository;
import com.placementhub.modules.notification.dto.BroadcastRequest;
import com.placementhub.modules.notification.dto.NotificationDto;
import com.placementhub.modules.notification.entity.Notification;
import com.placementhub.modules.notification.repository.NotificationRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class NotificationServiceImpl implements NotificationService {

    private static final Logger log = LoggerFactory.getLogger(NotificationServiceImpl.class);

    private final NotificationRepository notificationRepository;
    private final UserRepository userRepository;
    private final EmailService emailService;

    @Autowired
    public NotificationServiceImpl(
            NotificationRepository notificationRepository,
            UserRepository userRepository,
            EmailService emailService
    ) {
        this.notificationRepository = notificationRepository;
        this.userRepository = userRepository;
        this.emailService = emailService;
    }

    @Override
    @Transactional(readOnly = true)
    public List<NotificationDto> getUserNotifications(Long userId) {
        return notificationRepository.findByRecipientUserIdOrderByCreatedAtDesc(userId).stream()
                .map(this::mapToDto)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional(readOnly = true)
    public long getUnreadCount(Long userId) {
        return notificationRepository.countByRecipientUserIdAndIsReadFalse(userId);
    }

    @Override
    @Transactional
    public void markAsRead(Long userId, Long notificationId) {
        Notification notification = notificationRepository.findById(notificationId)
                .orElseThrow(() -> new ResourceNotFoundException("Notification", "id", notificationId));

        if (!notification.getRecipientUser().getId().equals(userId)) {
            throw new ResourceNotFoundException("Notification", "id", notificationId);
        }

        notification.setRead(true);
        notificationRepository.save(notification);
    }

    @Override
    @Transactional
    public void markAllAsRead(Long userId) {
        List<Notification> notifications = notificationRepository.findByRecipientUserIdOrderByCreatedAtDesc(userId);
        for (Notification notification : notifications) {
            if (!notification.isRead()) {
                notification.setRead(true);
            }
        }
        notificationRepository.saveAll(notifications);
    }

    @Override
    @Transactional
    public void broadcastNotification(BroadcastRequest request) {
        List<User> users = userRepository.findAll();
        List<Notification> notifications = new ArrayList<>();
        List<String> emails = new ArrayList<>();

        for (User user : users) {
            Notification n = Notification.builder()
                    .recipientUser(user)
                    .title(request.getTitle())
                    .message(request.getMessage())
                    .type(request.getType())
                    .isRead(false)
                    .build();
            notifications.add(n);
            if (user.getEmail() != null) {
                emails.add(user.getEmail());
            }
        }

        notificationRepository.saveAll(notifications);
        log.info("Broadcasted notification '{}' to {} users", request.getTitle(), users.size());

        // Send mass broadcast emails
        if (emailService != null && !emails.isEmpty()) {
            try {
                emailService.sendBroadcastEmail(emails, request.getTitle(), request.getMessage());
            } catch (Exception e) {
                log.warn("Failed to dispatch broadcast emails: {}", e.getMessage());
            }
        }
    }

    private NotificationDto mapToDto(Notification n) {
        return NotificationDto.builder()
                .id(n.getId())
                .title(n.getTitle())
                .message(n.getMessage())
                .type(n.getType())
                .isRead(n.isRead())
                .createdAt(n.getCreatedAt())
                .build();
    }
}
