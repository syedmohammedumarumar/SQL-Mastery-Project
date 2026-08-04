package com.placementhub.modules.learning.repository;

import com.placementhub.modules.learning.entity.Roadmap;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface RoadmapRepository extends JpaRepository<Roadmap, Long> {

    List<Roadmap> findByCategoryIgnoreCase(String category);
}
