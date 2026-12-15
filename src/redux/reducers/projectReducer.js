import {
  PROJECTS_REQUEST,
  PROJECTS_SUCCESS,
  PROJECTS_FAILURE,
  ADD_PROJECT_SUCCESS,
  UPDATE_PROJECT_SUCCESS,
  DELETE_PROJECT_SUCCESS,
} from "../actionType";

const initialState = {
  items: [],
  loading: false,
  error: null,
};

const projectReducer = (state = initialState, action) => {
  switch (action.type) {
    case PROJECTS_REQUEST:
      return {
        ...state,
        loading: true,
        error: null,
      };

    case PROJECTS_SUCCESS:
      return {
        ...state,
        loading: false,
        items: action.payload,
      };

    case ADD_PROJECT_SUCCESS:
      return {
        ...state,
        loading: false,
        items: [...state.items, action.payload],
      };

    case UPDATE_PROJECT_SUCCESS:
      return {
        ...state,
        loading: false,
        items: state.items.map((project) =>
          project.id === action.payload.id ? action.payload : project
        ),
      };

    case DELETE_PROJECT_SUCCESS:
      return {
        ...state,
        loading: false,
        items: state.items.filter((project) => project.id !== action.payload),
      };

    case PROJECTS_FAILURE:
      return {
        ...state,
        loading: false,
        error: action.payload,
      };

    default:
      return state;
  }
};

export default projectReducer;
