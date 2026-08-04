package com.placementhub.modules.calendar.entity;

import com.placementhub.audit.BaseEntity;
import jakarta.persistence.*;

import java.time.LocalDateTime;
import java.util.HashSet;
import java.util.Set;

@Entity
@Table(name = "placement_events")
public class PlacementEvent extends BaseEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "title", nullable = false)
    private String title;

    @Column(name = "event_type", nullable = false, length = 50)
    private String eventType; // Drive, Interview, Deadline, Talk, Workshop

    @Column(name = "company_name")
    private String companyName;

    @Column(name = "event_date", nullable = false)
    private LocalDateTime eventDate;

    @Column(name = "venue")
    private String venue;

    @Column(name = "target_batch")
    private Integer targetBatch;

    @ElementCollection(fetch = FetchType.EAGER)
    @CollectionTable(name = "event_target_branches", joinColumns = @JoinColumn(name = "placement_event_id"))
    @Column(name = "branch")
    private Set<String> targetBranches = new HashSet<>();

    @Column(name = "description", length = 2000)
    private String description;

    public PlacementEvent() {
    }

    public PlacementEvent(Long id, String title, String eventType, String companyName, LocalDateTime eventDate,
                          String venue, Integer targetBatch, Set<String> targetBranches, String description) {
        this.id = id;
        this.title = title;
        this.eventType = eventType;
        this.companyName = companyName;
        this.eventDate = eventDate;
        this.venue = venue;
        this.targetBatch = targetBatch;
        this.targetBranches = targetBranches != null ? targetBranches : new HashSet<>();
        this.description = description;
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

    public static PlacementEventBuilder builder() {
        return new PlacementEventBuilder();
    }

    public static class PlacementEventBuilder {
        private Long id;
        private String title;
        private String eventType;
        private String companyName;
        private LocalDateTime eventDate;
        private String venue;
        private Integer targetBatch;
        private Set<String> targetBranches = new HashSet<>();
        private String description;

        PlacementEventBuilder() {
        }

        public PlacementEventBuilder id(Long id) {
            this.id = id;
            return this;
        }

        public PlacementEventBuilder title(String title) {
            this.title = title;
            return this;
        }

        public PlacementEventBuilder eventType(String eventType) {
            this.eventType = eventType;
            return this;
        }

        public PlacementEventBuilder companyName(String companyName) {
            this.companyName = companyName;
            return this;
        }

        public PlacementEventBuilder eventDate(LocalDateTime eventDate) {
            this.eventDate = eventDate;
            return this;
        }

        public PlacementEventBuilder venue(String venue) {
            this.venue = venue;
            return this;
        }

        public PlacementEventBuilder targetBatch(Integer targetBatch) {
            this.targetBatch = targetBatch;
            return this;
        }

        public PlacementEventBuilder targetBranches(Set<String> targetBranches) {
            this.targetBranches = targetBranches;
            return this;
        }

        public PlacementEventBuilder description(String description) {
            this.description = description;
            return this;
        }

        public PlacementEvent build() {
            return new PlacementEvent(id, title, eventType, companyName, eventDate, venue, targetBatch, targetBranches, description);
        }
    }
}
