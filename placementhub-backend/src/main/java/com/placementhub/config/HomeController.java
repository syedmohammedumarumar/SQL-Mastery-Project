package com.placementhub.config;

import com.placementhub.payload.ApiResponse;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.LinkedHashMap;
import java.util.Map;

@RestController
@Tag(name = "Root Welcome API", description = "Root entry point providing platform links and status")
public class HomeController {

    @GetMapping("/")
    @Operation(summary = "Root entry point welcome response")
    public ResponseEntity<ApiResponse<Map<String, Object>>> rootWelcome() {
        Map<String, Object> details = new LinkedHashMap<>();
        details.put("platform", "PlacementHub Enterprise Campus Placement Management Platform");
        details.put("status", "UP");
        details.put("swaggerUiUrl", "/swagger-ui/index.html");
        details.put("apiDocsUrl", "/v3/api-docs");
        details.put("healthCheckUrl", "/actuator/health");
        details.put("message", "Welcome to PlacementHub REST API. Please visit Swagger UI at /swagger-ui/index.html for interactive documentation.");

        return ResponseEntity.ok(ApiResponse.success("PlacementHub Backend Service is running", details));
    }
}
