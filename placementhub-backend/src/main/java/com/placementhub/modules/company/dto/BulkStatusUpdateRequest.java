package com.placementhub.modules.company.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotEmpty;

import java.util.List;

public class BulkStatusUpdateRequest {

    @NotEmpty(message = "Application IDs list must not be empty")
    private List<Long> applicationIds;

    @NotBlank(message = "Status is required")
    private String status;

    public BulkStatusUpdateRequest() {
    }

    public BulkStatusUpdateRequest(List<Long> applicationIds, String status) {
        this.applicationIds = applicationIds;
        this.status = status;
    }

    public List<Long> getApplicationIds() {
        return applicationIds;
    }

    public void setApplicationIds(List<Long> applicationIds) {
        this.applicationIds = applicationIds;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public static BulkStatusUpdateRequestBuilder builder() {
        return new BulkStatusUpdateRequestBuilder();
    }

    public static class BulkStatusUpdateRequestBuilder {
        private List<Long> applicationIds;
        private String status;

        BulkStatusUpdateRequestBuilder() {
        }

        public BulkStatusUpdateRequestBuilder applicationIds(List<Long> applicationIds) {
            this.applicationIds = applicationIds;
            return this;
        }

        public BulkStatusUpdateRequestBuilder status(String status) {
            this.status = status;
            return this;
        }

        public BulkStatusUpdateRequest build() {
            return new BulkStatusUpdateRequest(applicationIds, status);
        }
    }
}
