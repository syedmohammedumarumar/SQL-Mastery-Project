package com.placementhub.modules.notification.dto;

import com.placementhub.enums.NotificationType;
import jakarta.validation.constraints.NotBlank;

public class BroadcastRequest {

    @NotBlank(message = "Title is required")
    private String title;

    @NotBlank(message = "Message is required")
    private String message;

    private NotificationType type = NotificationType.INFO;

    public BroadcastRequest() {
    }

    public BroadcastRequest(String title, String message, NotificationType type) {
        this.title = title;
        this.message = message;
        this.type = type != null ? type : NotificationType.INFO;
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

    public static BroadcastRequestBuilder builder() {
        return new BroadcastRequestBuilder();
    }

    public static class BroadcastRequestBuilder {
        private String title;
        private String message;
        private NotificationType type = NotificationType.INFO;

        BroadcastRequestBuilder() {
        }

        public BroadcastRequestBuilder title(String title) {
            this.title = title;
            return this;
        }

        public BroadcastRequestBuilder message(String message) {
            this.message = message;
            return this;
        }

        public BroadcastRequestBuilder type(NotificationType type) {
            this.type = type;
            return this;
        }

        public BroadcastRequest build() {
            return new BroadcastRequest(title, message, type);
        }
    }
}
