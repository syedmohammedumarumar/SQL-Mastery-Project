package com.placementhub.modules.company.repository;

import com.placementhub.enums.CompanyType;
import com.placementhub.modules.company.entity.Company;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface CompanyRepository extends JpaRepository<Company, Long>, JpaSpecificationExecutor<Company> {

    List<Company> findByCompanyType(CompanyType companyType);

    List<Company> findByStatus(String status);

    Boolean existsByName(String name);
}
