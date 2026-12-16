import axiosClient from "../../api/axiosClient";
import { wait } from "../../utils/delay";
import { resolveNextId } from "../../utils/id";
import {
  PROJECTS_REQUEST,
  PROJECTS_SUCCESS,
  PROJECTS_FAILURE,
  ADD_PROJECT_SUCCESS,
  UPDATE_PROJECT_SUCCESS,
  DELETE_PROJECT_SUCCESS,
} from "../actionType";

// Helper to keep error messages simple and consistent
const getErrorMessage = (error) => {
  return error.response?.data?.message || error.message || "Something went wrong";
};

// 1. Fetch all projects from db.json
export const fetchProjects = () => async (dispatch, getState) => {
  dispatch({ type: PROJECTS_REQUEST });
  try {
    const isInitialLoad = getState().projects.items.length === 0;
    const response = await axiosClient.get("/projects");
    if (isInitialLoad) {
      await wait();
    }
    dispatch({ type: PROJECTS_SUCCESS, payload: response.data });
  } catch (error) {
    dispatch({ type: PROJECTS_FAILURE, payload: getErrorMessage(error) });
  }
};

// 2. Create a new project
export const addProject = (projectData) => async (dispatch, getState) => {
  dispatch({ type: PROJECTS_REQUEST });
  try {
    const id =
      projectData.id ||
      (await resolveNextId(
        getState().projects.items,
        async () => (await axiosClient.get("/projects")).data
      ));
    const newProject = {
      id,
      ...projectData,
      createdAt: projectData.createdAt || new Date().toISOString().split("T")[0],
    };
    const response = await axiosClient.post("/projects", newProject);
    dispatch({ type: ADD_PROJECT_SUCCESS, payload: response.data });
  } catch (error) {
    dispatch({ type: PROJECTS_FAILURE, payload: getErrorMessage(error) });
  }
};

// 3. Update an existing project by id
export const updateProject = (id, projectData) => async (dispatch) => {
  dispatch({ type: PROJECTS_REQUEST });
  try {
    const response = await axiosClient.put(`/projects/${id}`, projectData);
    dispatch({ type: UPDATE_PROJECT_SUCCESS, payload: response.data });
  } catch (error) {
    dispatch({ type: PROJECTS_FAILURE, payload: getErrorMessage(error) });
  }
};

// 4. Delete a project by id
export const deleteProject = (id) => async (dispatch) => {
  dispatch({ type: PROJECTS_REQUEST });
  try {
    await axiosClient.delete(`/projects/${id}`);
    dispatch({ type: DELETE_PROJECT_SUCCESS, payload: id });
  } catch (error) {
    dispatch({ type: PROJECTS_FAILURE, payload: getErrorMessage(error) });
  }
};
