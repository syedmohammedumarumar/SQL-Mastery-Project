# Stage 1: Build the Spring Boot application JAR
FROM maven:3.9.9-eclipse-temurin-21-alpine AS builder

WORKDIR /app

# Copy Maven dependency descriptor
COPY pom.xml .

# Download dependencies (offline cache layer)
RUN mvn dependency:go-offline -B

# Copy source code
COPY src ./src

# Package application JAR without running tests (tests are pre-validated)
RUN mvn clean package -DskipTests

# Stage 2: Lightweight Alpine JRE Runtime Image
FROM eclipse-temurin:21-jre-alpine

WORKDIR /app

# Create non-root system group and user for security
RUN addgroup -S appgroup && adduser -S appuser -G appgroup

# Copy compiled JAR artifact from builder stage
COPY --from=builder /app/target/placementhub-backend-0.0.1-SNAPSHOT.jar app.jar

# Set ownership to non-root user
RUN chown -R appuser:appgroup /app

USER appuser

# Expose Spring Boot HTTP Tomcat Port
EXPOSE 8080

# Configure JVM memory settings and container entrypoint
ENTRYPOINT ["java", "-XX:+UseG1GC", "-XX:MaxRAMPercentage=75.0", "-Djava.security.egd=file:/dev/./urandom", "-jar", "app.jar"]
