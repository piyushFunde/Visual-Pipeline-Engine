package com.example.demo;

import java.io.IOException;
import java.util.Locale;
import java.util.Map;

import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.security.core.Authentication;
import org.springframework.security.oauth2.core.user.OAuth2User;
import org.springframework.security.web.authentication.AuthenticationSuccessHandler;

import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

public class GoogleLoginSuccessHandler implements AuthenticationSuccessHandler {

    private static final String ACCOUNT_ID = "accountId";

    private final AccountRepository accountRepository;
    private final String frontendUrl;

    public GoogleLoginSuccessHandler(AccountRepository accountRepository, String frontendUrl) {
        this.accountRepository = accountRepository;
        this.frontendUrl = frontendUrl.replaceAll("/+$", "");
    }

    @Override
    public void onAuthenticationSuccess(
            HttpServletRequest request,
            HttpServletResponse response,
            Authentication authentication) throws IOException, ServletException {
        if (!(authentication.getPrincipal() instanceof OAuth2User googleUser)) {
            reject(response);
            return;
        }

        Map<String, Object> attributes = googleUser.getAttributes();
        Object emailClaim = attributes.get("email");
        if (!(emailClaim instanceof String email)
                || !Boolean.TRUE.equals(attributes.get("email_verified"))) {
            reject(response);
            return;
        }

        String normalizedEmail = email.trim().toLowerCase(Locale.ROOT);
        if (normalizedEmail.isEmpty() || normalizedEmail.length() > 320) {
            reject(response);
            return;
        }

        AccountEntity account = accountRepository.findByEmail(normalizedEmail).orElse(null);
        if (account == null) {
            String name = displayName(attributes.get("name"), normalizedEmail);
            try {
                account = accountRepository.saveAndFlush(new AccountEntity(normalizedEmail, name, null));
            } catch (DataIntegrityViolationException exception) {
                account = accountRepository.findByEmail(normalizedEmail).orElseThrow(() -> exception);
            }
        }

        request.getSession(true).setAttribute(ACCOUNT_ID, account.getId());
        response.sendRedirect(frontendUrl + "/dashboard");
    }

    private void reject(HttpServletResponse response) throws IOException {
        response.sendRedirect(frontendUrl + "/login?oauthError=1");
    }

    private static String displayName(Object nameClaim, String email) {
        String name = nameClaim instanceof String value && !value.isBlank()
                ? value.trim()
                : email.substring(0, email.indexOf('@'));
        return name.length() <= 120 ? name : name.substring(0, 120);
    }
}
