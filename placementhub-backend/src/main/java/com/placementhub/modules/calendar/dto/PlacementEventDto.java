package com.placementhub.modules.calendar.dto;

import java.time.LocalDateTime;
import java.util.Set;

public class PlacementEventDto {

    private Long id;
    private String title;
    private String eventType;
    private String companyName;
    private LocalDateTime eventDate;
    private String venue;
    private Integer targetBatch;
    private Set<String> targetBranches;
    private String description;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;

    public PlacementEventDto() {
    }

    public PlacementEventDto(Long id, String title, String eventType, String companyName, LocalDateTime eventDate,
                             String venue, Integer targetBatch, Set<String> targetBranches, String description,
                             LocalDateTime createdAt, LocalDateTime updatedAt) {
        this.id = id;
        this.title = title;
        this.eventType = eventType;
        this.companyName = companyName;
        this.eventDate = eventDate;
        this.venue = venue;
        this.targetBatch = targetBatch;
        this.targetBranches = targetBranches;
        this.description = description;
        this.createdAt = createdAt;
        this.updatedAt = updatedAt;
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

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }

    public LocalDateTime getUpdatedAt() {
        return updatedAt;
    }

    public void setUpdatedAt(LocalDateTime updatedAt) {
        this.updatedAt = updatedAt;
    }

    public static PlacementEventDtoBuilder builder() {
        return new PlacementEventDtoBuilder();
    }

    public static class PlacementEventDtoBuilder {
        private Long id;
        private String title;
        private String eventType;
        private String companyName;
        private LocalDateTime eventDate;
        private String venue;
        private Integer targetBatch;
        private Set<String> targetBranches;
        private String description;
        private LocalDateTime createdAt;
        private LocalDateTime updatedAt;

        PlacementEventDtoBuilder() {
        }

        public PlacementEventDtoBuilder id(Long id) {
            this.id = id;
            return this;
        }

        public PlacementEventDtoBuilder title(String title) {
            this.title = title;
            return this;
        }

        public PlacementEventDtoBuilder eventType(String eventType) {
            this.eventType = eventType;
            return this;
        }

        public PlacementEventDtoBuilder companyName(String companyName) {
            this.companyName = companyName;
            return this;
        }

        public PlacementEventDtoBuilder eventDate(LocalDateTime eventDate) {
            this.eventDate = eventDate;
            return this;
        }

        public PlacementEventDtoBuilder venue(String venue) {
            this.venue = venue;
            return this;
        }

        public PlacementEventDtoBuilder targetBatch(Integer targetBatch) {
            this.targetBatch = targetBatch;
            return this;
        }

        public PlacementEventDtoBuilder targetBranches(Set<String> targetBranches) {
            this.targetBranches = targetBranches;
            return this;
        }

        public PlacementEventDtoBuilder description(String description) {
            this.description = description;
            return this;
        }

        public PlacementEventDtoBuilder createdAt(LocalDateTime createdAt) {
            this.createdAt = createdAt;
            return this;
        }

        public PlacementEventDtoBuilder updatedAt(LocalDateTime updatedAt) {
            this.updatedAt = updatedAt;
            return this;
        }

        public PlacementEventDto build() {
            return new PlacementEventDto(id, title, eventType, companyName, eventDate, venue, targetBatch, targetBranches, description, createdAt, updatedAt);
        }
    }
}
