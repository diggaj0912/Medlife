package com.medibyte.api.meta;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

/** Reference data: languages offered on the language picker. Read-only from the app's perspective. */
@Entity
@Table(name = "languages")
public class Language {

    @Id
    @Column(length = 8)
    private String code;

    @Column(nullable = false, columnDefinition = "text")
    private String name;

    @Column(name = "native_name", nullable = false, columnDefinition = "text")
    private String nativeName;

    @Column(nullable = false)
    private boolean rtl;

    @Column(name = "sort_order", nullable = false)
    private int sortOrder;

    @Column(nullable = false)
    private boolean enabled;

    protected Language() {}

    public String getCode() {
        return code;
    }

    public String getName() {
        return name;
    }

    public String getNativeName() {
        return nativeName;
    }

    public boolean isRtl() {
        return rtl;
    }

    public int getSortOrder() {
        return sortOrder;
    }

    public boolean isEnabled() {
        return enabled;
    }
}
