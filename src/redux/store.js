import { legacy_createStore as createStore, applyMiddleware } from "redux";
import { thunk } from "redux-thunk";
import rootReducer from "./reducers/rootReducer";

// Traditional Redux store with thunk middleware for async Axios calls
const store = createStore(rootReducer, applyMiddleware(thunk));

export default store;
