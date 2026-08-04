package com.placementhub.modules.analytics.service;

import com.placementhub.enums.PlacementStatus;
import com.placementhub.modules.analytics.dto.CompanyPlacementStatsDto;
import com.placementhub.modules.analytics.dto.DashboardStatsDto;
import com.placementhub.modules.analytics.dto.DepartmentStatsDto;
import com.placementhub.modules.analytics.dto.PackageDistributionDto;
import com.placementhub.modules.company.entity.Company;
import com.placementhub.modules.company.repository.CompanyRepository;
import com.placementhub.modules.company.repository.StudentApplicationRepository;
import com.placementhub.modules.student.entity.StudentProfile;
import com.placementhub.modules.student.repository.StudentRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.nio.charset.StandardCharsets;
import java.util.*;
import java.util.stream.Collectors;

@Service
public class AnalyticsServiceImpl implements AnalyticsService {

    private final StudentRepository studentRepository;
    private final CompanyRepository companyRepository;
    private final StudentApplicationRepository applicationRepository;

    public AnalyticsServiceImpl(
            StudentRepository studentRepository,
            CompanyRepository companyRepository,
            StudentApplicationRepository applicationRepository
    ) {
        this.studentRepository = studentRepository;
        this.companyRepository = companyRepository;
        this.applicationRepository = applicationRepository;
    }

    @Override
    @Transactional(readOnly = true)
    public DashboardStatsDto getDashboardStats() {
        long totalStudents = studentRepository.count();
        long placedStudents = studentRepository.countByPlacementStatus(PlacementStatus.PLACED);
        long unplacedStudents = totalStudents - placedStudents;
        long totalCompanies = companyRepository.count();
        long totalApplications = applicationRepository.count();

        double placementRate = totalStudents > 0 ? ((double) placedStudents / totalStudents) * 100.0 : 0.0;

        List<Company> companies = companyRepository.findAll();
        double highestPackage = companies.stream()
                .mapToDouble(c -> c.getPackageCtc() != null ? c.getPackageCtc() : 0.0)
                .max()
                .orElse(0.0);

        double averagePackage = companies.stream()
                .mapToDouble(c -> c.getPackageCtc() != null ? c.getPackageCtc() : 0.0)
                .average()
                .orElse(0.0);

        return DashboardStatsDto.builder()
                .totalStudents(totalStudents)
                .placedStudents(placedStudents)
                .unplacedStudents(unplacedStudents)
                .totalCompanies(totalCompanies)
                .totalApplications(totalApplications)
                .placementRate(Math.round(placementRate * 100.0) / 100.0)
                .highestPackage(highestPackage)
                .averagePackage(Math.round(averagePackage * 100.0) / 100.0)
                .build();
    }

    @Override
    @Transactional(readOnly = true)
    public List<DepartmentStatsDto> getDepartmentStats() {
        List<StudentProfile> allStudents = studentRepository.findAll();
        Map<String, List<StudentProfile>> byDept = allStudents.stream()
                .filter(s -> s.getDepartment() != null)
                .collect(Collectors.groupingBy(StudentProfile::getDepartment));

        List<DepartmentStatsDto> result = new ArrayList<>();
        for (Map.Entry<String, List<StudentProfile>> entry : byDept.entrySet()) {
            String dept = entry.getKey();
            List<StudentProfile> deptStudents = entry.getValue();

            long total = deptStudents.size();
            long placed = deptStudents.stream()
                    .filter(s -> s.getPlacementStatus() == PlacementStatus.PLACED)
                    .count();
            long unplaced = total - placed;
            double rate = total > 0 ? ((double) placed / total) * 100.0 : 0.0;

            result.add(DepartmentStatsDto.builder()
                    .department(dept)
                    .totalStudents(total)
                    .placedStudents(placed)
                    .unplacedStudents(unplaced)
                    .placementRate(Math.round(rate * 100.0) / 100.0)
                    .build());
        }

        return result;
    }

    @Override
    @Transactional(readOnly = true)
    public List<CompanyPlacementStatsDto> getCompanyPlacementStats() {
        List<Company> companies = companyRepository.findAll();
        List<CompanyPlacementStatsDto> stats = new ArrayList<>();

        for (Company company : companies) {
            long totalApps = applicationRepository.countByCompanyId(company.getId());
            long selected = applicationRepository.countByCompanyIdAndStatus(company.getId(), "SELECTED");

            stats.add(CompanyPlacementStatsDto.builder()
                    .companyId(company.getId())
                    .companyName(company.getName())
                    .packageCtc(company.getPackageCtc())
                    .totalApplications(totalApps)
                    .totalSelected(selected)
                    .build());
        }

        return stats;
    }

    @Override
    @Transactional(readOnly = true)
    public List<PackageDistributionDto> getPackageDistribution() {
        List<Company> companies = companyRepository.findAll();
        long totalCompanies = companies.size();

        long band3to6 = companies.stream()
                .filter(c -> c.getPackageCtc() != null && c.getPackageCtc() >= 3.0 && c.getPackageCtc() < 6.0)
                .count();

        long band6to10 = companies.stream()
                .filter(c -> c.getPackageCtc() != null && c.getPackageCtc() >= 6.0 && c.getPackageCtc() < 10.0)
                .count();

        long band10to15 = companies.stream()
                .filter(c -> c.getPackageCtc() != null && c.getPackageCtc() >= 10.0 && c.getPackageCtc() < 15.0)
                .count();

        long band15plus = companies.stream()
                .filter(c -> c.getPackageCtc() != null && c.getPackageCtc() >= 15.0)
                .count();

        List<PackageDistributionDto> distribution = new ArrayList<>();
        distribution.add(createDistribution("3-6 LPA", band3to6, totalCompanies));
        distribution.add(createDistribution("6-10 LPA", band6to10, totalCompanies));
        distribution.add(createDistribution("10-15 LPA", band10to15, totalCompanies));
        distribution.add(createDistribution("15+ LPA", band15plus, totalCompanies));

        return distribution;
    }

    @Override
    @Transactional(readOnly = true)
    public byte[] exportPlacementDataCsv() {
        List<StudentProfile> students = studentRepository.findAll();
        StringBuilder csv = new StringBuilder();
        csv.append("ID,USN,Name,Email,Department,Batch,CGPA,Placement Status,Company Placed\n");

        for (StudentProfile s : students) {
            String name = s.getUser() != null ? s.getUser().getName() : "";
            String email = s.getUser() != null ? s.getUser().getEmail() : "";
            String company = s.getCompanyPlaced() != null ? s.getCompanyPlaced() : "N/A";

            csv.append(s.getId()).append(",")
                    .append(s.getUsn() != null ? s.getUsn() : "").append(",")
                    .append("\"").append(name).append("\",")
                    .append(email).append(",")
                    .append(s.getDepartment() != null ? s.getDepartment() : "").append(",")
                    .append(s.getBatch() != null ? s.getBatch() : "").append(",")
                    .append(s.getCgpa() != null ? s.getCgpa() : "").append(",")
                    .append(s.getPlacementStatus() != null ? s.getPlacementStatus() : "").append(",")
                    .append("\"").append(company).append("\"\n");
        }

        return csv.toString().getBytes(StandardCharsets.UTF_8);
    }

    private PackageDistributionDto createDistribution(String label, long count, long total) {
        double pct = total > 0 ? ((double) count / total) * 100.0 : 0.0;
        return PackageDistributionDto.builder()
                .rangeLabel(label)
                .studentCount(count)
                .percentage(Math.round(pct * 100.0) / 100.0)
                .build();
    }
}
