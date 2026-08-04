package com.placementhub.modules.notification.dto;

import com.placementhub.enums.NotificationType;

import java.time.LocalDateTime;

public class NotificationDto {

    private Long id;
    private String title;
    private String message;
    private NotificationType type;
    private boolean isRead;
    private LocalDateTime createdAt;

    public NotificationDto() {
    }

    public NotificationDto(Long id, String title, String message, NotificationType type, boolean isRead, LocalDateTime createdAt) {
        this.id = id;
        this.title = title;
        this.message = message;
        this.type = type;
        this.isRead = isRead;
        this.createdAt = createdAt;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public String getMessage() {
        return message;
    }

    public void setMessage(String message) {
        this.message = message;
    }

    public NotificationType getType() {
        return type;
    }

    public void setType(NotificationType type) {
        this.type = type;
    }

    public boolean isRead() {
        return isRead;
    }

    public void setRead(boolean read) {
        isRead = read;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }

    public static NotificationDtoBuilder builder() {
        return new NotificationDtoBuilder();
    }

    public static class NotificationDtoBuilder {
        private Long id;
        private String title;
        private String message;
        private NotificationType type;
        private boolean isRead;
        private LocalDateTime createdAt;

        NotificationDtoBuilder() {
        }

        public NotificationDtoBuilder id(Long id) {
            this.id = id;
            return this;
        }

        public NotificationDtoBuilder title(String title) {
            this.title = title;
            return this;
        }

        public NotificationDtoBuilder message(String message) {
            this.message = message;
            return this;
        }

        public NotificationDtoBuilder type(NotificationType type) {
            this.type = type;
            return this;
        }

        public NotificationDtoBuilder isRead(boolean isRead) {
            this.isRead = isRead;
            return this;
        }

        public NotificationDtoBuilder createdAt(LocalDateTime createdAt) {
            this.createdAt = createdAt;
            return this;
        }

        public NotificationDto build() {
            return new NotificationDto(id, title, message, type, isRead, createdAt);
        }
    }
}
