package com.placementhub.modules.auth.service;

import com.placementhub.modules.auth.dto.*;
import com.placementhub.security.UserPrincipal;

public interface AuthService {

    JwtAuthResponse login(LoginRequest loginRequest);

    UserDto register(RegisterRequest registerRequest);

    String forgotPassword(ForgotPasswordRequest forgotPasswordRequest);

    String resetPassword(ResetPasswordRequest resetPasswordRequest);

    UserDto getCurrentUser(UserPrincipal currentUser);
}
