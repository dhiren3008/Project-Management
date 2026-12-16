import axiosClient from "../../api/axiosClient";
import { wait } from "../../utils/delay";
import { resolveNextId } from "../../utils/id";
import {
  TASKS_REQUEST,
  TASKS_SUCCESS,
  TASKS_FAILURE,
  ADD_TASK_SUCCESS,
  UPDATE_TASK_SUCCESS,
  DELETE_TASK_SUCCESS,
} from "../actionType";

// Helper to keep error messages simple and consistent
const getErrorMessage = (error) => {
  return error.response?.data?.message || error.message || "Something went wrong";
};

// 1. Fetch all tasks from db.json
export const fetchTasks = () => async (dispatch, getState) => {
  dispatch({ type: TASKS_REQUEST });
  try {
    const isInitialLoad = getState().tasks.items.length === 0;
    const response = await axiosClient.get("/tasks");
    if (isInitialLoad) {
      await wait();
    }
    dispatch({ type: TASKS_SUCCESS, payload: response.data });
  } catch (error) {
    dispatch({ type: TASKS_FAILURE, payload: getErrorMessage(error) });
  }
};

// 2. Create a new task
export const addTask = (taskData) => async (dispatch, getState) => {
  dispatch({ type: TASKS_REQUEST });
  try {
    const id =
      taskData.id ||
      (await resolveNextId(
        getState().tasks.items,
        async () => (await axiosClient.get("/tasks")).data
      ));
    const newTask = {
      id,
      ...taskData,
    };
    const response = await axiosClient.post("/tasks", newTask);
    dispatch({ type: ADD_TASK_SUCCESS, payload: response.data });
  } catch (error) {
    dispatch({ type: TASKS_FAILURE, payload: getErrorMessage(error) });
  }
};

// 3. Update an existing task by id
export const updateTask = (id, taskData) => async (dispatch) => {
  dispatch({ type: TASKS_REQUEST });
  try {
    const response = await axiosClient.put(`/tasks/${id}`, taskData);
    dispatch({ type: UPDATE_TASK_SUCCESS, payload: response.data });
  } catch (error) {
    dispatch({ type: TASKS_FAILURE, payload: getErrorMessage(error) });
  }
};

// 4. Delete a task by id
export const deleteTask = (id) => async (dispatch) => {
  dispatch({ type: TASKS_REQUEST });
  try {
    await axiosClient.delete(`/tasks/${id}`);
    dispatch({ type: DELETE_TASK_SUCCESS, payload: id });
  } catch (error) {
    dispatch({ type: TASKS_FAILURE, payload: getErrorMessage(error) });
  }
};
