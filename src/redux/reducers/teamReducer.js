import {
  TEAM_REQUEST,
  TEAM_SUCCESS,
  TEAM_FAILURE,
  ADD_MEMBER_SUCCESS,
  UPDATE_MEMBER_SUCCESS,
  DELETE_MEMBER_SUCCESS,
} from "../actionType";

const initialState = {
  items: [],
  loading: false,
  error: null,
};

const teamReducer = (state = initialState, action) => {
  switch (action.type) {
    case TEAM_REQUEST:
      return {
        ...state,
        loading: true,
        error: null,
      };

    case TEAM_SUCCESS:
      return {
        ...state,
        loading: false,
        items: action.payload,
      };

    case ADD_MEMBER_SUCCESS:
      return {
        ...state,
        loading: false,
        items: [...state.items, action.payload],
      };

    case UPDATE_MEMBER_SUCCESS:
      return {
        ...state,
        loading: false,
        items: state.items.map((member) =>
          member.id === action.payload.id ? action.payload : member
        ),
      };

    case DELETE_MEMBER_SUCCESS:
      return {
        ...state,
        loading: false,
        items: state.items.filter((member) => member.id !== action.payload),
      };

    case TEAM_FAILURE:
      return {
        ...state,
        loading: false,
        error: action.payload,
      };

    default:
      return state;
  }
};

export default teamReducer;
