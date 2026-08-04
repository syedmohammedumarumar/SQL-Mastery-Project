package com.placementhub.modules.calendar.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

import java.time.LocalDateTime;
import java.util.Set;

public class PlacementEventRequest {

    @NotBlank(message = "Event title is required")
    private String title;

    @NotBlank(message = "Event type is required")
    private String eventType;

    private String companyName;

    @NotNull(message = "Event date and time is required")
    private LocalDateTime eventDate;

    private String venue;

    private Integer targetBatch;

    private Set<String> targetBranches;

    private String description;

    public PlacementEventRequest() {
    }

    public PlacementEventRequest(String title, String eventType, String companyName, LocalDateTime eventDate,
                                 String venue, Integer targetBatch, Set<String> targetBranches, String description) {
        this.title = title;
        this.eventType = eventType;
        this.companyName = companyName;
        this.eventDate = eventDate;
        this.venue = venue;
        this.targetBatch = targetBatch;
        this.targetBranches = targetBranches;
        this.description = description;
    }

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public String getEventType() {
        return eventType;
    }

    public void setEventType(String eventType) {
        this.eventType = eventType;
    }

    public String getCompanyName() {
        return companyName;
    }

    public void setCompanyName(String companyName) {
        this.companyName = companyName;
    }

    public LocalDateTime getEventDate() {
        return eventDate;
    }

    public void setEventDate(LocalDateTime eventDate) {
        this.eventDate = eventDate;
    }

    public String getVenue() {
        return venue;
    }

    public void setVenue(String venue) {
        this.venue = venue;
    }

    public Integer getTargetBatch() {
        return targetBatch;
    }

    public void setTargetBatch(Integer targetBatch) {
        this.targetBatch = targetBatch;
    }

    public Set<String> getTargetBranches() {
        return targetBranches;
    }

    public void setTargetBranches(Set<String> targetBranches) {
        this.targetBranches = targetBranches;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public static PlacementEventRequestBuilder builder() {
        return new PlacementEventRequestBuilder();
    }

    public static class PlacementEventRequestBuilder {
        private String title;
        private String eventType;
        private String companyName;
        private LocalDateTime eventDate;
        private String venue;
        private Integer targetBatch;
        private Set<String> targetBranches;
        private String description;

        PlacementEventRequestBuilder() {
        }

        public PlacementEventRequestBuilder title(String title) {
            this.title = title;
            return this;
        }

        public PlacementEventRequestBuilder eventType(String eventType) {
            this.eventType = eventType;
            return this;
        }

        public PlacementEventRequestBuilder companyName(String companyName) {
            this.companyName = companyName;
            return this;
        }

        public PlacementEventRequestBuilder eventDate(LocalDateTime eventDate) {
            this.eventDate = eventDate;
            return this;
        }

        public PlacementEventRequestBuilder venue(String venue) {
            this.venue = venue;
            return this;
        }

        public PlacementEventRequestBuilder targetBatch(Integer targetBatch) {
            this.targetBatch = targetBatch;
            return this;
        }

        public PlacementEventRequestBuilder targetBranches(Set<String> targetBranches) {
            this.targetBranches = targetBranches;
            return this;
        }

        public PlacementEventRequestBuilder description(String description) {
            this.description = description;
            return this;
        }

        public PlacementEventRequest build() {
            return new PlacementEventRequest(title, eventType, companyName, eventDate, venue, targetBatch, targetBranches, description);
        }
    }
}
