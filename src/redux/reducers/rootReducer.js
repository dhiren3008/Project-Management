import { combineReducers } from "redux";
import projectReducer from "./projectReducer";
import teamReducer from "./teamReducer";
import taskReducer from "./taskReducer";

const rootReducer = combineReducers({
  projects: projectReducer,
  team: teamReducer,
  tasks: taskReducer,
});

export default rootReducer;
