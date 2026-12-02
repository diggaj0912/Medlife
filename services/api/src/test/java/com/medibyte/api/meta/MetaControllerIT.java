package com.medibyte.api.meta;

import static org.hamcrest.Matchers.hasSize;
import static org.hamcrest.Matchers.matchesPattern;
import static org.hamcrest.Matchers.notNullValue;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.content;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.header;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import com.medibyte.api.TestcontainersConfiguration;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.context.annotation.Import;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

@SpringBootTest
@AutoConfigureMockMvc
@Import(TestcontainersConfiguration.class)
class MetaControllerIT {

    @Autowired
    MockMvc mvc;

    @Test
    void metaReturnsConfigAndLanguagesFromFlywayData() throws Exception {
        mvc.perform(get("/api/v1/meta"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.appName").value("MEDIBYTE Healthcare"))
                .andExpect(jsonPath("$.otpLength").value(6))
                .andExpect(jsonPath("$.otpResendSeconds").value(30))
                .andExpect(jsonPath("$.currency").value("INR"))
                .andExpect(jsonPath("$.languages", hasSize(14)))
                .andExpect(jsonPath("$.languages[0].code").value("en"))
                .andExpect(jsonPath("$.languages[1].nativeName").value("हिन्दी"));
    }

    @Test
    void languagesFlagsUrduAsRtl() throws Exception {
        mvc.perform(get("/api/v1/meta/languages"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[?(@.code == 'ur')].rtl").value(true));
    }

    @Test
    void protectedEndpointsReturnProblemJson401() throws Exception {
        mvc.perform(get("/api/v1/me"))
                .andExpect(status().isUnauthorized())
                .andExpect(content().contentTypeCompatibleWith(MediaType.APPLICATION_PROBLEM_JSON))
                .andExpect(jsonPath("$.status").value(401))
                .andExpect(jsonPath("$.type").value("https://api.medibyte.health/problems/unauthorized"))
                .andExpect(jsonPath("$.requestId", notNullValue()));
    }

    @Test
    void requestIdIsEchoedOrGenerated() throws Exception {
        mvc.perform(get("/api/v1/meta").header("X-Request-Id", "client-req-12345"))
                .andExpect(header().string("X-Request-Id", "client-req-12345"));

        // Unsafe ids (log-injection attempt) are replaced with a generated UUID.
        mvc.perform(get("/api/v1/meta").header("X-Request-Id", "bad\nid"))
                .andExpect(header().string("X-Request-Id", matchesPattern("^[0-9a-f-]{36}$")));
    }

    @Test
    void openApiDocIsPublished() throws Exception {
        mvc.perform(get("/v3/api-docs"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.paths['/api/v1/meta'].get.operationId").value("getAppMeta"));
    }

    @Test
    void healthIsUp() throws Exception {
        mvc.perform(get("/actuator/health")).andExpect(status().isOk()).andExpect(jsonPath("$.status").value("UP"));
    }
}
