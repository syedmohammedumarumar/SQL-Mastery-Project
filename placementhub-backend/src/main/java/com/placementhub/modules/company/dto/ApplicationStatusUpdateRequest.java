package com.placementhub.modules.company.dto;

import jakarta.validation.constraints.NotBlank;

public class ApplicationStatusUpdateRequest {

    @NotBlank(message = "Status is required")
    private String status;

    public ApplicationStatusUpdateRequest() {
    }

    public ApplicationStatusUpdateRequest(String status) {
        this.status = status;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public static ApplicationStatusUpdateRequestBuilder builder() {
        return new ApplicationStatusUpdateRequestBuilder();
    }

    public static class ApplicationStatusUpdateRequestBuilder {
        private String status;

        ApplicationStatusUpdateRequestBuilder() {
        }

        public ApplicationStatusUpdateRequestBuilder status(String status) {
            this.status = status;
            return this;
        }

        public ApplicationStatusUpdateRequest build() {
            return new ApplicationStatusUpdateRequest(status);
        }
    }
}
