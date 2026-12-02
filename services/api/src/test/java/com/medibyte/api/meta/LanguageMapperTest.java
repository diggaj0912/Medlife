package com.medibyte.api.meta;

import static org.assertj.core.api.Assertions.assertThat;

import java.lang.reflect.Field;
import org.junit.jupiter.api.Test;
import org.mapstruct.factory.Mappers;

class LanguageMapperTest {

    private final LanguageMapper mapper = Mappers.getMapper(LanguageMapper.class);

    @Test
    void mapsAllFields() throws Exception {
        Language urdu = language("ur", "Urdu", "اردو", true);

        MetaDtos.LanguageDto dto = mapper.toDto(urdu);

        assertThat(dto.code()).isEqualTo("ur");
        assertThat(dto.name()).isEqualTo("Urdu");
        assertThat(dto.nativeName()).isEqualTo("اردو");
        assertThat(dto.rtl()).isTrue();
    }

    private static Language language(String code, String name, String nativeName, boolean rtl) throws Exception {
        var ctor = Language.class.getDeclaredConstructor();
        ctor.setAccessible(true);
        Language l = ctor.newInstance();
        set(l, "code", code);
        set(l, "name", name);
        set(l, "nativeName", nativeName);
        set(l, "rtl", rtl);
        return l;
    }

    private static void set(Object target, String field, Object value) throws Exception {
        Field f = target.getClass().getDeclaredField(field);
        f.setAccessible(true);
        f.set(target, value);
    }
}
