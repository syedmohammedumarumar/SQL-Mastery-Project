# 🏛 PlacementHub Backend — Spring Boot 3.x API Service

Production-grade RESTful API service built with Java 21 LTS and Spring Boot 3.x for campus placement management.

## 🚀 Quick Start (Development)

### Prerequisites
- **Java 21 LTS** or higher
- **Maven 3.9+**
- **MySQL 8.x** running on `localhost:306`

### Build & Run
```bash
# Compile and package application
mvn clean package -DskipTests

# Run Spring Boot application
mvn spring-boot:run
```

The server will start on `http://localhost:8080`.

### API Documentation & Swagger UI
- Interactive Swagger UI: `http://localhost:8080/swagger-ui.html`
- OpenAPI Docs JSON: `http://localhost:8080/v3/api-docs`
- Health Check: `http://localhost:8080/actuator/health`
