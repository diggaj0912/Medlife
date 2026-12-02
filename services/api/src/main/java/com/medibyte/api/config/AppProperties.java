package com.medibyte.api.config;

import jakarta.validation.Valid;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;
import java.time.Duration;
import java.util.List;
import org.springframework.boot.context.properties.ConfigurationProperties;
import org.springframework.validation.annotation.Validated;

/** Typed application configuration under the {@code medibyte.*} prefix. */
@Validated
@ConfigurationProperties(prefix = "medibyte")
public record AppProperties(@Valid @NotNull Otp otp, @Valid @NotNull Cors cors) {

    /**
     * OTP settings. Length is configurable (brief §2: default 6). Rate limits are enforced in Phase 1.
     */
    public record Otp(
            @Min(4) @Max(8) int length,
            @NotNull Duration ttl,
            @NotNull Duration resendAfter,
            @Min(1) int maxVerifyAttempts) {}

    /** Explicit CORS allowlist; never "*". */
    public record Cors(@NotNull List<String> allowedOrigins) {}
}
