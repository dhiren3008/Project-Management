import {
  TASKS_REQUEST,
  TASKS_SUCCESS,
  TASKS_FAILURE,
  ADD_TASK_SUCCESS,
  UPDATE_TASK_SUCCESS,
  DELETE_TASK_SUCCESS,
} from "../actionType";

const initialState = {
  items: [],
  loading: false,
  error: null,
};

const taskReducer = (state = initialState, action) => {
  switch (action.type) {
    case TASKS_REQUEST:
      return {
        ...state,
        loading: true,
        error: null,
      };

    case TASKS_SUCCESS:
      return {
        ...state,
        loading: false,
        items: action.payload,
      };

    case ADD_TASK_SUCCESS:
      return {
        ...state,
        loading: false,
        items: [...state.items, action.payload],
      };

    case UPDATE_TASK_SUCCESS:
      return {
        ...state,
        loading: false,
        items: state.items.map((task) =>
          task.id === action.payload.id ? action.payload : task
        ),
      };

    case DELETE_TASK_SUCCESS:
      return {
        ...state,
        loading: false,
        items: state.items.filter((task) => task.id !== action.payload),
      };

    case TASKS_FAILURE:
      return {
        ...state,
        loading: false,
        error: action.payload,
      };

    default:
      return state;
  }
};

export default taskReducer;
