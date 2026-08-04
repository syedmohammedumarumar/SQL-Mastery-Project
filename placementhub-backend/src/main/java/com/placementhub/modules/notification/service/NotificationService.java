package com.placementhub.modules.notification.service;

import com.placementhub.modules.notification.dto.BroadcastRequest;
import com.placementhub.modules.notification.dto.NotificationDto;

import java.util.List;

public interface NotificationService {

    List<NotificationDto> getUserNotifications(Long userId);

    long getUnreadCount(Long userId);

    void markAsRead(Long userId, Long notificationId);

    void markAllAsRead(Long userId);

    void broadcastNotification(BroadcastRequest request);
}
