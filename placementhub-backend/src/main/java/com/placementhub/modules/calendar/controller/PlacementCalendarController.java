package com.placementhub.modules.calendar.controller;

import com.placementhub.modules.calendar.dto.PlacementEventDto;
import com.placementhub.modules.calendar.dto.PlacementEventRequest;
import com.placementhub.modules.calendar.service.PlacementCalendarService;
import com.placementhub.payload.ApiResponse;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/calendar")
@Tag(name = "Placement Calendar & Events", description = "APIs for Placement Drives Schedule, Interview Dates, Registration Deadlines, and Upcoming Events")
public class PlacementCalendarController {

    private final PlacementCalendarService calendarService;

    public PlacementCalendarController(PlacementCalendarService calendarService) {
        this.calendarService = calendarService;
    }

    @GetMapping("/events")
    @Operation(summary = "Get placement calendar events with optional year, month, and eventType filters")
    public ResponseEntity<ApiResponse<List<PlacementEventDto>>> getEvents(
            @RequestParam(value = "year", required = false) Integer year,
            @RequestParam(value = "month", required = false) Integer month,
            @RequestParam(value = "eventType", required = false) String eventType
    ) {
        List<PlacementEventDto> events = calendarService.getEvents(year, month, eventType);
        return ResponseEntity.ok(ApiResponse.success("Calendar events retrieved", events));
    }

    @GetMapping("/upcoming")
    @Operation(summary = "Get upcoming placement events and deadlines for student dashboard")
    public ResponseEntity<ApiResponse<List<PlacementEventDto>>> getUpcomingEvents(
            @RequestParam(value = "limit", defaultValue = "5", required = false) int limit
    ) {
        List<PlacementEventDto> upcoming = calendarService.getUpcomingEvents(limit);
        return ResponseEntity.ok(ApiResponse.success("Upcoming events retrieved", upcoming));
    }

    @GetMapping("/events/{id}")
    @Operation(summary = "Get event details by ID")
    public ResponseEntity<ApiResponse<PlacementEventDto>> getEventById(@PathVariable("id") Long id) {
        PlacementEventDto event = calendarService.getEventById(id);
        return ResponseEntity.ok(ApiResponse.success("Event details retrieved", event));
    }

    @PostMapping("/events")
    @PreAuthorize("hasRole('ADMIN') or hasRole('RECRUITER')")
    @Operation(summary = "Create a new placement calendar event (Admin/Recruiter only)")
    public ResponseEntity<ApiResponse<PlacementEventDto>> createEvent(@Valid @RequestBody PlacementEventRequest request) {
        PlacementEventDto created = calendarService.createEvent(request);
        return new ResponseEntity<>(ApiResponse.success("Calendar event created successfully", created), HttpStatus.CREATED);
    }

    @PutMapping("/events/{id}")
    @PreAuthorize("hasRole('ADMIN') or hasRole('RECRUITER')")
    @Operation(summary = "Update a placement calendar event (Admin/Recruiter only)")
    public ResponseEntity<ApiResponse<PlacementEventDto>> updateEvent(
            @PathVariable("id") Long id,
            @Valid @RequestBody PlacementEventRequest request
    ) {
        PlacementEventDto updated = calendarService.updateEvent(id, request);
        return ResponseEntity.ok(ApiResponse.success("Calendar event updated successfully", updated));
    }

    @DeleteMapping("/events/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    @Operation(summary = "Delete a placement calendar event (Admin only)")
    public ResponseEntity<ApiResponse<String>> deleteEvent(@PathVariable("id") Long id) {
        calendarService.deleteEvent(id);
        return ResponseEntity.ok(ApiResponse.success("Calendar event deleted successfully"));
    }
}
