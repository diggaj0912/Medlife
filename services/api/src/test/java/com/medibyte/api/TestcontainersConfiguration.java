package com.medibyte.api;

import java.time.Duration;
import org.springframework.boot.test.context.TestConfiguration;
import org.springframework.boot.testcontainers.service.connection.ServiceConnection;
import org.springframework.context.annotation.Bean;
import org.testcontainers.containers.GenericContainer;
import org.testcontainers.containers.PostgreSQLContainer;
import org.testcontainers.utility.DockerImageName;

/** Real PostGIS + Redis for integration tests (same images as infra/docker-compose.yml). */
@TestConfiguration(proxyBeanMethods = false)
public class TestcontainersConfiguration {

    /** PostGIS init creates extensions then restarts the server: slower than plain Postgres on loaded machines. */
    private static final Duration STARTUP = Duration.ofMinutes(4);

    @Bean
    @ServiceConnection
    PostgreSQLContainer<?> postgres() {
        return new PostgreSQLContainer<>(
                        DockerImageName.parse("postgis/postgis:16-3.4").asCompatibleSubstituteFor("postgres"))
                .withStartupTimeout(STARTUP);
    }

    @Bean
    @ServiceConnection(name = "redis")
    GenericContainer<?> redis() {
        return new GenericContainer<>(DockerImageName.parse("redis:7-alpine"))
                .withExposedPorts(6379)
                .withStartupTimeout(STARTUP);
    }
}
