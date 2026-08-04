package com.placementhub.modules.learning.repository;

import com.placementhub.modules.learning.entity.MockTest;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface MockTestRepository extends JpaRepository<MockTest, Long> {

    List<MockTest> findByCategoryIgnoreCase(String category);
}
