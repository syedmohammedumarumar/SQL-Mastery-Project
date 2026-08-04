package com.placementhub.config;

import com.placementhub.payload.ApiResponse;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/v1/health")
@Tag(name = "Health Check API", description = "System status & health verification endpoints")
public class HealthController {

    @GetMapping
    @Operation(summary = "Check Backend API Health Status", description = "Returns active health indicators, service status, and timestamp.")
    public ResponseEntity<ApiResponse<Map<String, Object>>> checkHealth() {
        Map<String, Object> statusDetails = new HashMap<>();
        statusDetails.put("status", "UP");
        statusDetails.put("service", "PlacementHub Backend API");
        statusDetails.put("version", "v1.0");
        statusDetails.put("environment", "active");

        return ResponseEntity.ok(ApiResponse.success("PlacementHub API is healthy and operational", statusDetails));
    }
}
