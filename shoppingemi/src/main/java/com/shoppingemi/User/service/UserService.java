package com.shoppingemi.User.service;

import com.shoppingemi.User.dto.UserRequestDTO;
import com.shoppingemi.User.dto.UserResponseDTO;
import com.shoppingemi.User.dto.LoginRequestDTO;

import java.util.List;

public interface UserService {
    UserResponseDTO registerUser(UserRequestDTO userRequest);
    List<UserResponseDTO> getAllUsers();
    UserResponseDTO getUserById(Long id);
    String deleteUser(Long id);
    String loginUser(LoginRequestDTO loginRequest);
}
