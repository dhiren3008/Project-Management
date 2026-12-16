import axiosClient from "../../api/axiosClient";
import { wait } from "../../utils/delay";
import { resolveNextId } from "../../utils/id";
import {
  TEAM_REQUEST,
  TEAM_SUCCESS,
  TEAM_FAILURE,
  ADD_MEMBER_SUCCESS,
  UPDATE_MEMBER_SUCCESS,
  DELETE_MEMBER_SUCCESS,
} from "../actionType";

// Helper to keep error messages simple and consistent
const getErrorMessage = (error) => {
  return error.response?.data?.message || error.message || "Something went wrong";
};

// 1. Fetch all team members from db.json
export const fetchMembers = () => async (dispatch, getState) => {
  dispatch({ type: TEAM_REQUEST });
  try {
    const isInitialLoad = getState().team.items.length === 0;
    const response = await axiosClient.get("/members");
    if (isInitialLoad) {
      await wait();
    }
    dispatch({ type: TEAM_SUCCESS, payload: response.data });
  } catch (error) {
    dispatch({ type: TEAM_FAILURE, payload: getErrorMessage(error) });
  }
};

// 2. Add a new team member
export const addMember = (memberData) => async (dispatch, getState) => {
  dispatch({ type: TEAM_REQUEST });
  try {
    const id =
      memberData.id ||
      (await resolveNextId(
        getState().team.items,
        async () => (await axiosClient.get("/members")).data
      ));
    const newMember = {
      id,
      ...memberData,
    };
    const response = await axiosClient.post("/members", newMember);
    dispatch({ type: ADD_MEMBER_SUCCESS, payload: response.data });
  } catch (error) {
    dispatch({ type: TEAM_FAILURE, payload: getErrorMessage(error) });
  }
};

// 3. Update an existing team member by id
export const updateMember = (id, memberData) => async (dispatch) => {
  dispatch({ type: TEAM_REQUEST });
  try {
    const response = await axiosClient.put(`/members/${id}`, memberData);
    dispatch({ type: UPDATE_MEMBER_SUCCESS, payload: response.data });
  } catch (error) {
    dispatch({ type: TEAM_FAILURE, payload: getErrorMessage(error) });
  }
};

// 4. Delete a team member by id
export const deleteMember = (id) => async (dispatch) => {
  dispatch({ type: TEAM_REQUEST });
  try {
    await axiosClient.delete(`/members/${id}`);
    dispatch({ type: DELETE_MEMBER_SUCCESS, payload: id });
  } catch (error) {
    dispatch({ type: TEAM_FAILURE, payload: getErrorMessage(error) });
  }
};
