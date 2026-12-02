package com.medibyte.api.meta;

import com.medibyte.api.meta.MetaDtos.LanguageDto;
import java.util.List;
import org.mapstruct.Mapper;

@Mapper
public interface LanguageMapper {

    LanguageDto toDto(Language language);

    List<LanguageDto> toDtos(List<Language> languages);
}
