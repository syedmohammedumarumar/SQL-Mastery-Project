package com.placementhub.modules.calendar.service;

import com.placementhub.modules.calendar.dto.PlacementEventDto;
import com.placementhub.modules.calendar.dto.PlacementEventRequest;

import java.util.List;

public interface PlacementCalendarService {

    List<PlacementEventDto> getEvents(Integer year, Integer month, String eventType);

    List<PlacementEventDto> getUpcomingEvents(int limit);

    PlacementEventDto getEventById(Long id);

    PlacementEventDto createEvent(PlacementEventRequest request);

    PlacementEventDto updateEvent(Long id, PlacementEventRequest request);

    void deleteEvent(Long id);
}
