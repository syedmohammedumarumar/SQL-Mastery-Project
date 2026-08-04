package com.placementhub.modules.analytics.service;

import com.placementhub.modules.analytics.dto.CompanyPlacementStatsDto;
import com.placementhub.modules.analytics.dto.DashboardStatsDto;
import com.placementhub.modules.analytics.dto.DepartmentStatsDto;
import com.placementhub.modules.analytics.dto.PackageDistributionDto;

import java.util.List;

public interface AnalyticsService {

    DashboardStatsDto getDashboardStats();

    List<DepartmentStatsDto> getDepartmentStats();

    List<CompanyPlacementStatsDto> getCompanyPlacementStats();

    List<PackageDistributionDto> getPackageDistribution();

    byte[] exportPlacementDataCsv();
}
