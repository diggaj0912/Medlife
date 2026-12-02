package com.medibyte.api.meta;

import com.medibyte.api.config.AppProperties;
import com.medibyte.api.meta.MetaDtos.AppMetaDto;
import com.medibyte.api.meta.MetaDtos.LanguageDto;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import java.util.List;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.boot.info.BuildProperties;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

/** Public, unauthenticated bootstrap data that clients fetch on launch. */
@RestController
@RequestMapping("/api/v1/meta")
@Tag(name = "Meta", description = "App bootstrap configuration")
public class MetaController {

    private final LanguageRepository languages;
    private final LanguageMapper mapper;
    private final AppProperties props;
    private final String apiVersion;

    public MetaController(
            LanguageRepository languages,
            LanguageMapper mapper,
            AppProperties props,
            ObjectProvider<BuildProperties> build) {
        this.languages = languages;
        this.mapper = mapper;
        this.props = props;
        BuildProperties b = build.getIfAvailable();
        this.apiVersion = b != null ? b.getVersion() : "dev";
    }

    @GetMapping
    @Transactional(readOnly = true)
    @Operation(operationId = "getAppMeta", summary = "App configuration and supported languages")
    public AppMetaDto meta() {
        return new AppMetaDto(
                "MEDIBYTE Healthcare",
                apiVersion,
                props.otp().length(),
                props.otp().resendAfter().toSeconds(),
                "INR",
                listLanguages());
    }

    @GetMapping("/languages")
    @Transactional(readOnly = true)
    @Operation(operationId = "listLanguages", summary = "Languages available on the language picker")
    public List<LanguageDto> languages() {
        return listLanguages();
    }

    private List<LanguageDto> listLanguages() {
        return mapper.toDtos(languages.findByEnabledTrueOrderBySortOrderAsc());
    }
}
