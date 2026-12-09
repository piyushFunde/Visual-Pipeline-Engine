package com.example.demo;

import org.springframework.beans.factory.ObjectProvider;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.oauth2.client.registration.ClientRegistrationRepository;
import org.springframework.security.web.authentication.AuthenticationFailureHandler;

@Configuration
public class SecurityConfiguration {

    @Bean
    SecurityFilterChain applicationSecurity(
            HttpSecurity http,
            ObjectProvider<ClientRegistrationRepository> registrationRepositories,
            AccountRepository accountRepository,
            @Value("${app.frontend.url:http://localhost:3000}") String frontendUrl) throws Exception {
        http.authorizeHttpRequests(authorize -> authorize.anyRequest().permitAll())
                .csrf(csrf -> csrf.ignoringRequestMatchers(
                        "/auth/**", "/pipelines/**", "/runs/**", "/api/**", "/templates/**"));

        ClientRegistrationRepository registrations = registrationRepositories.getIfAvailable();
        if (registrations != null) {
            AuthenticationFailureHandler failureHandler = (request, response, exception) ->
                    response.sendRedirect(frontendUrl.replaceAll("/+$", "") + "/login?oauthError=1");
            http.oauth2Login(oauth -> oauth
                    .clientRegistrationRepository(registrations)
                    .successHandler(new GoogleLoginSuccessHandler(accountRepository, frontendUrl))
                    .failureHandler(failureHandler));
        }

        return http.build();
    }
}
