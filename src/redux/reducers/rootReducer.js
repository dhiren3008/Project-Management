import { combineReducers } from "redux";
import projectReducer from "./projectReducer";
import teamReducer from "./teamReducer";
import taskReducer from "./taskReducer";
import authReducer from "./authReducer";

const rootReducer = combineReducers({
  projects: projectReducer,
  team: teamReducer,
  tasks: taskReducer,
  auth: authReducer,
});

export default rootReducer;
