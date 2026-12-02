package com.medibyte.api.web;

/** Stable problem "type" URIs so clients can branch on error kind, not on message text. */
public final class ProblemTypes {

    private static final String BASE = "https://api.medibyte.health/problems/";

    public static final String VALIDATION = BASE + "validation";
    public static final String NOT_FOUND = BASE + "not-found";
    public static final String UNAUTHORIZED = BASE + "unauthorized";
    public static final String FORBIDDEN = BASE + "forbidden";
    public static final String CONFLICT = BASE + "conflict";
    public static final String INTERNAL = BASE + "internal";

    private ProblemTypes() {}
}
