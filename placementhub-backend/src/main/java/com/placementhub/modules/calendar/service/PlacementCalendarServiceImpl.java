package com.placementhub.modules.calendar.service;

import com.placementhub.exception.ResourceNotFoundException;
import com.placementhub.modules.calendar.dto.PlacementEventDto;
import com.placementhub.modules.calendar.dto.PlacementEventRequest;
import com.placementhub.modules.calendar.entity.PlacementEvent;
import com.placementhub.modules.calendar.repository.PlacementEventRepository;
import jakarta.persistence.criteria.Predicate;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.util.StringUtils;

import java.time.LocalDateTime;
import java.time.YearMonth;
import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class PlacementCalendarServiceImpl implements PlacementCalendarService {

    private static final Logger log = LoggerFactory.getLogger(PlacementCalendarServiceImpl.class);

    private final PlacementEventRepository eventRepository;

    public PlacementCalendarServiceImpl(PlacementEventRepository eventRepository) {
        this.eventRepository = eventRepository;
    }

    @Override
    @Transactional(readOnly = true)
    public List<PlacementEventDto> getEvents(Integer year, Integer month, String eventType) {
        Specification<PlacementEvent> spec = (root, query, cb) -> {
            List<Predicate> predicates = new ArrayList<>();

            if (year != null) {
                LocalDateTime start;
                LocalDateTime end;
                if (month != null) {
                    YearMonth ym = YearMonth.of(year, month);
                    start = ym.atDay(1).atStartOfDay();
                    end = ym.atEndOfMonth().atTime(23, 59, 59);
                } else {
                    start = LocalDateTime.of(year, 1, 1, 0, 0, 0);
                    end = LocalDateTime.of(year, 12, 31, 23, 59, 59);
                }
                predicates.add(cb.between(root.get("eventDate"), start, end));
            }

            if (StringUtils.hasText(eventType)) {
                predicates.add(cb.equal(cb.lower(root.get("eventType")), eventType.toLowerCase()));
            }

            return cb.and(predicates.toArray(new Predicate[0]));
        };

        Sort sort = Sort.by("eventDate").ascending();
        return eventRepository.findAll(spec, sort).stream()
                .map(this::mapToDto)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional(readOnly = true)
    public List<PlacementEventDto> getUpcomingEvents(int limit) {
        int pageSize = limit > 0 ? limit : 5;
        PageRequest pageRequest = PageRequest.of(0, pageSize);

        return eventRepository.findByEventDateAfterOrderByEventDateAsc(LocalDateTime.now(), pageRequest).stream()
                .map(this::mapToDto)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional(readOnly = true)
    public PlacementEventDto getEventById(Long id) {
        PlacementEvent event = eventRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("PlacementEvent", "id", id));
        return mapToDto(event);
    }

    @Override
    @Transactional
    public PlacementEventDto createEvent(PlacementEventRequest request) {
        PlacementEvent event = PlacementEvent.builder()
                .title(request.getTitle())
                .eventType(request.getEventType())
                .companyName(request.getCompanyName())
                .eventDate(request.getEventDate())
                .venue(request.getVenue())
                .targetBatch(request.getTargetBatch())
                .targetBranches(request.getTargetBranches())
                .description(request.getDescription())
                .build();

        PlacementEvent saved = eventRepository.save(event);
        log.info("Placement event '{}' created for date: {}", saved.getTitle(), saved.getEventDate());
        return mapToDto(saved);
    }

    @Override
    @Transactional
    public PlacementEventDto updateEvent(Long id, PlacementEventRequest request) {
        PlacementEvent event = eventRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("PlacementEvent", "id", id));

        event.setTitle(request.getTitle());
        event.setEventType(request.getEventType());
        event.setCompanyName(request.getCompanyName());
        event.setEventDate(request.getEventDate());
        event.setVenue(request.getVenue());
        event.setTargetBatch(request.getTargetBatch());
        if (request.getTargetBranches() != null) {
            event.setTargetBranches(request.getTargetBranches());
        }
        event.setDescription(request.getDescription());

        PlacementEvent saved = eventRepository.save(event);
        log.info("Placement event ID {} updated", id);
        return mapToDto(saved);
    }

    @Override
    @Transactional
    public void deleteEvent(Long id) {
        PlacementEvent event = eventRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("PlacementEvent", "id", id));
        eventRepository.delete(event);
        log.info("Placement event ID {} deleted", id);
    }

    private PlacementEventDto mapToDto(PlacementEvent event) {
        return PlacementEventDto.builder()
                .id(event.getId())
                .title(event.getTitle())
                .eventType(event.getEventType())
                .companyName(event.getCompanyName())
                .eventDate(event.getEventDate())
                .venue(event.getVenue())
                .targetBatch(event.getTargetBatch())
                .targetBranches(event.getTargetBranches())
                .description(event.getDescription())
                .createdAt(event.getCreatedAt())
                .updatedAt(event.getUpdatedAt())
                .build();
    }
}
