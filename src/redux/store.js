import { configureStore } from '@reduxjs/toolkit';
import createSagaMiddleware from 'redux-saga';
import rootSaga from './saga';

// Import our modern slices
import healthcareReducer from './healthcareSlice';

const sagaMiddleware = createSagaMiddleware();

const store = configureStore({
  reducer: {
    // This defines the shape of your state: state.healthcare and state.staff
    healthcare: healthcareReducer,
     
  },
  middleware: (getDefaultMiddleware) => 
    getDefaultMiddleware({ thunk: false }).concat(sagaMiddleware),
});

sagaMiddleware.run(rootSaga);

export default store;