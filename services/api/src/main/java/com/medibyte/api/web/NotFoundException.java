package com.medibyte.api.web;

/** Thrown by services when a requested resource does not exist; mapped to 404 problem+json. */
public class NotFoundException extends RuntimeException {

    public NotFoundException(String resource, Object id) {
        super(resource + " not found: " + id);
    }
}
