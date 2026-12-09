package com.example.demo;

import java.util.Map;
import java.util.Optional;
import java.util.Set;

import org.junit.jupiter.api.Test;
import org.springframework.mock.web.MockHttpServletRequest;
import org.springframework.mock.web.MockHttpServletResponse;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.oauth2.core.user.DefaultOAuth2User;

import static org.assertj.core.api.Assertions.assertThat;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

class GoogleLoginSuccessHandlerTests {

    private final AccountRepository accountRepository = mock(AccountRepository.class);
    private final GoogleLoginSuccessHandler handler =
            new GoogleLoginSuccessHandler(accountRepository, "http://localhost:3000/");

    @Test
    void linksOnlyVerifiedGoogleEmailAndEstablishesAnAppSession() throws Exception {
        AccountEntity account = mock(AccountEntity.class);
        when(account.getId()).thenReturn(42L);
        when(accountRepository.findByEmail("person@example.com")).thenReturn(Optional.of(account));
        MockHttpServletRequest request = new MockHttpServletRequest();
        MockHttpServletResponse response = new MockHttpServletResponse();

        handler.onAuthenticationSuccess(
                request,
                response,
                authentication(Map.of(
                        "email", "Person@Example.com",
                        "email_verified", true,
                        "name", "Person Example")));

        assertThat(request.getSession().getAttribute("accountId")).isEqualTo(42L);
        assertThat(response.getRedirectedUrl()).isEqualTo("http://localhost:3000/dashboard");
        verify(accountRepository, never()).saveAndFlush(any(AccountEntity.class));
    }

    @Test
    void rejectsUnverifiedGoogleEmailWithoutCreatingAnAccount() throws Exception {
        MockHttpServletResponse response = new MockHttpServletResponse();

        handler.onAuthenticationSuccess(
                new MockHttpServletRequest(),
                response,
                authentication(Map.of(
                        "email", "person@example.com",
                        "email_verified", false)));

        assertThat(response.getRedirectedUrl()).isEqualTo("http://localhost:3000/login?oauthError=1");
        verify(accountRepository, never()).findByEmail(any());
        verify(accountRepository, never()).saveAndFlush(any(AccountEntity.class));
    }

    @Test
    void createsPasswordlessAccountForNewVerifiedGoogleUser() throws Exception {
        AccountEntity account = mock(AccountEntity.class);
        when(account.getId()).thenReturn(42L);
        when(accountRepository.findByEmail("person@example.com")).thenReturn(Optional.empty());
        when(accountRepository.saveAndFlush(any(AccountEntity.class))).thenReturn(account);
        MockHttpServletRequest request = new MockHttpServletRequest();
        MockHttpServletResponse response = new MockHttpServletResponse();

        handler.onAuthenticationSuccess(
                request,
                response,
                authentication(Map.of(
                        "email", "Person@Example.com",
                        "email_verified", true,
                        "name", "Person Example")));

        assertThat(request.getSession().getAttribute("accountId")).isEqualTo(42L);
        assertThat(response.getRedirectedUrl()).isEqualTo("http://localhost:3000/dashboard");
        org.mockito.ArgumentCaptor<AccountEntity> accountCaptor =
                org.mockito.ArgumentCaptor.forClass(AccountEntity.class);
        verify(accountRepository).saveAndFlush(accountCaptor.capture());
        assertThat(accountCaptor.getValue().getEmail()).isEqualTo("person@example.com");
        assertThat(accountCaptor.getValue().getDisplayName()).isEqualTo("Person Example");
        assertThat(accountCaptor.getValue().getPasswordHash()).isNull();
    }

    private static org.springframework.security.core.Authentication authentication(Map<String, Object> attributes) {
        DefaultOAuth2User user = new DefaultOAuth2User(
                Set.of(new SimpleGrantedAuthority("ROLE_USER")),
                attributes,
                "email");
        org.springframework.security.authentication.UsernamePasswordAuthenticationToken authentication =
                new org.springframework.security.authentication.UsernamePasswordAuthenticationToken(
                        user, null, user.getAuthorities());
        return authentication;
    }
}
