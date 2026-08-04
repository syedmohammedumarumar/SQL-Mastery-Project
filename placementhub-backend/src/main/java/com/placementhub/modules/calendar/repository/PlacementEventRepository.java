package com.placementhub.modules.calendar.repository;

import com.placementhub.modules.calendar.entity.PlacementEvent;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;

@Repository
public interface PlacementEventRepository extends JpaRepository<PlacementEvent, Long>, JpaSpecificationExecutor<PlacementEvent> {

    List<PlacementEvent> findByEventDateBetweenOrderByEventDateAsc(LocalDateTime start, LocalDateTime end);

    List<PlacementEvent> findByEventDateAfterOrderByEventDateAsc(LocalDateTime now, Pageable pageable);
}
