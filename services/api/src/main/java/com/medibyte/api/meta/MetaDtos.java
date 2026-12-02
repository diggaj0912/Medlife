package com.medibyte.api.meta;

import io.swagger.v3.oas.annotations.media.Schema;
import java.util.List;

/** Response DTOs for the meta endpoints. */
public final class MetaDtos {

    private MetaDtos() {}

    @Schema(name = "Language")
    public record LanguageDto(
            @Schema(example = "hi", requiredMode = Schema.RequiredMode.REQUIRED) String code,
            @Schema(example = "Hindi", requiredMode = Schema.RequiredMode.REQUIRED) String name,
            @Schema(example = "हिन्दी", requiredMode = Schema.RequiredMode.REQUIRED) String nativeName,
            @Schema(requiredMode = Schema.RequiredMode.REQUIRED) boolean rtl) {}

    @Schema(name = "AppMeta")
    public record AppMetaDto(
            @Schema(example = "MEDIBYTE Healthcare", requiredMode = Schema.RequiredMode.REQUIRED) String appName,
            @Schema(example = "0.1.0", requiredMode = Schema.RequiredMode.REQUIRED) String apiVersion,
            @Schema(description = "Number of digits in login OTPs", example = "6",
                    requiredMode = Schema.RequiredMode.REQUIRED) int otpLength,
            @Schema(description = "Seconds before an OTP can be resent", example = "30",
                    requiredMode = Schema.RequiredMode.REQUIRED) long otpResendSeconds,
            @Schema(example = "INR", requiredMode = Schema.RequiredMode.REQUIRED) String currency,
            @Schema(requiredMode = Schema.RequiredMode.REQUIRED) List<LanguageDto> languages) {}
}
