import axiosClient from "../../api/axiosClient";
import { wait } from "../../utils/delay";
import {
  LOGIN_REQUEST,
  LOGIN_SUCCESS,
  LOGIN_FAILURE,
  LOGOUT,
  CLEAR_AUTH_ERROR,
} from "../actionType";

const AUTH_STORAGE_KEY = "authUser";

// Helper to keep error messages consistent across actions
const getErrorMessage = (error) => {
  return error.response?.data?.message || error.message || "Something went wrong";
};

/**
 * Verify email, password, and selected role ("admin" or "member") against db.json /users.
 * Returns true on success or false on failure so the caller can show a toast or redirect.
 */
export const loginUser = ({ email, password, role }) => async (dispatch) => {
  dispatch({ type: LOGIN_REQUEST });

  try {
    const cleanEmail = email.trim().toLowerCase();

    // Query json-server for a matching user with the selected role
    const [response] = await Promise.all([
      axiosClient.get("/users", {
        params: {
          email: cleanEmail,
          password,
          role,
        },
      }),
      // Brief pause so the loading state doesn't flicker on fast local requests
      wait(700),
    ]);

    const matchedUser = response.data?.[0];

    if (!matchedUser) {
      dispatch({
        type: LOGIN_FAILURE,
        payload: `Invalid email or password for ${role} login.`,
      });
      return false;
    }

    // Never store the password in Redux or localStorage
    const safeUser = {
      id: matchedUser.id,
      name: matchedUser.name,
      email: matchedUser.email,
      role: matchedUser.role,
    };
    localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(safeUser));

    dispatch({ type: LOGIN_SUCCESS, payload: safeUser });
    return true;
  } catch (error) {
    dispatch({ type: LOGIN_FAILURE, payload: getErrorMessage(error) });
    return false;
  }
};

/**
 * Clear saved session from localStorage and reset Redux auth state.
 */
export const logoutUser = () => {
  localStorage.removeItem(AUTH_STORAGE_KEY);
  return { type: LOGOUT };
};

/**
 * Clear any previous login error message (e.g., when switching Admin/Member tabs).
 */
export const clearAuthError = () => ({ type: CLEAR_AUTH_ERROR });
