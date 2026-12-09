package com.example.demo;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.web.servlet.MockMvc;

import static org.hamcrest.Matchers.containsString;
import static org.hamcrest.Matchers.is;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.header;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest(properties = {
        "app.auth.google.client-id=test-client-id",
        "app.auth.google.client-secret=test-client-secret"
})
@AutoConfigureMockMvc
class GoogleOAuthConfigurationIntegrationTests {

    @Autowired
    private MockMvc mockMvc;

    @Test
    void startsGoogleAuthorizationWhenCredentialsAreConfigured() throws Exception {
        mockMvc.perform(get("/oauth2/authorization/google"))
                .andExpect(status().is3xxRedirection())
                .andExpect(header().string("Location", containsString("accounts.google.com")));
    }

    @Test
    void advertisesGoogleProviderWhenCredentialsAreConfigured() throws Exception {
        mockMvc.perform(get("/auth/providers"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.google", is(true)));
    }
}
