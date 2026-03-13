// 1. ALL Saga imports consolidated at the very top!
import { call, put, select, takeLatest, takeEvery, fork } from "redux-saga/effects";

// 2. Import trigger actions AND reducers
import { 
  fetchPatients, prefetchPatients, setPatientsPage, 
  fetchAppointments, setAppointments, 
  fetchMedicalRecords, setMedicalRecords,
  submitPatientForm, addToQueue, clearQueue,
  fetchPatientDetails, setSelectedPatientDetails,
  addFormSubmission, setLoading, setError,
  // NEW: Import the test actions
  fetchTestPatients, setTestPatients
} from "./healthcareSlice";

// --- API Calls ---
const fetchPatientsAPI = (page, limit) => fetch(`https://jsonplaceholder.typicode.com/users?_page=${page}&_limit=${limit}`).then(res => res.json());
const fetchAppointmentsAPI = () => fetch("https://jsonplaceholder.typicode.com/todos").then(res => res.json());
const fetchRecordsAPI = () => fetch("https://jsonplaceholder.typicode.com/posts").then(res => res.json());

// Feature 2 & 3 Mock APIs
const submitFormAPI = (data) => new Promise(res => setTimeout(() => res({ status: "success", data }), 1000));
const fetchDetailsAPI = async (id) => {
  await new Promise(res => setTimeout(res, 2000)); 
  return fetch(`https://jsonplaceholder.typicode.com/users/${id}`).then(res => res.json());
};

// --- Worker Sagas ---

// NEW: The Caching Demonstration Worker
function* fetchTestPatientsSaga() {
  try {
    // 1. Check if we already have the data
    const existingData = yield select(state => state.healthcare.testPatients);
    
    // 2. The Bouncer Logic
    if (existingData.length > 0) {
      console.log("data already in store network request skipped");
      return; 
    }

    // 3. If no data, do the heavy lifting
    yield put(setLoading(true));
    const data = yield call(fetchPatientsAPI, 1, 10); // Fetch page 1, limit 10
    yield put(setTestPatients(data));
    yield put(setLoading(false));

  } catch (error) {
    console.error("Test fetch failed", error);
    yield put(setLoading(false));
  }
}

function* fetchPatientsSaga(action) {
  const page = action.payload || 1; 
  const limit = 2; 

  try {
    const existingData = yield select(state => state.healthcare.patientsByPage[page]);
    
    if (!existingData) {
      yield put(setLoading(true)); 
      yield put(setError(null));   
      
      const data = yield call(fetchPatientsAPI, page, limit);          
      yield put(setPatientsPage({ page, data }));   
      
      yield put(setLoading(false));
    }

    yield put(prefetchPatients(page + 1));

  } catch (error) {
    yield fork(setError("Failed to load patients."));
  }
}

function* prefetchPatientsSaga(action) {
  const nextPage = action.payload;
  const limit = 2;

  try {
    const existingData = yield select(state => state.healthcare.patientsByPage[nextPage]);
    if (existingData) {
      console.log(`Page ${nextPage} already in vault. Skipping silent fetch.`);
      return; 
    }

    console.log(`Silently fetching page ${nextPage} in the background...`);
    const data = yield call(fetchPatientsAPI, nextPage, limit);
    
    if (data.length > 0) {
      yield put(setPatientsPage({ page: nextPage, data }));
    }

  } catch (error) {
    console.log("Silent pre-fetch failed. Ignoring to prevent UI disruption.");
  }
}

function* fetchAppointmentsSaga() {
  try {
    const data = yield call(fetchAppointmentsAPI);
    yield put(setAppointments(data.slice(0, 5)));
  } catch (error) {
    console.error(error);
  }
}

function* fetchMedicalRecordsSaga() {
  try {
    const data = yield call(fetchRecordsAPI);
    yield put(setMedicalRecords(data.slice(0, 5)));
  } catch (error) {
    console.error(error);
  }
}

function* submitFormSaga(action) {
  const isOnline = yield select(state => state.healthcare.isOnline);

  if (!isOnline) {
    console.log("Network offline. Adding to Redux queue...");
    yield put(addToQueue(action.payload));
  } else {
    yield put(setLoading(true));
    yield call(submitFormAPI, action.payload);
    console.log("Form submitted directly to API:", action.payload);
    
    yield put(addFormSubmission(action.payload)); 
    
    yield put(setLoading(false));
  }
}

function* flushQueueSaga() {
  const queue = yield select(state => state.healthcare.offlineQueue);
  if (queue.length > 0) {
    console.log(`Network restored! Flushing ${queue.length} items from queue...`);
    yield put(setLoading(true));
    
    for (let item of queue) {
      yield call(submitFormAPI, item);
      yield put(addFormSubmission(item));
    }
    
    yield put(clearQueue());
    console.log("Queue flushed successfully.");
    yield put(setLoading(false));
  }
}

function* fetchDetailsSaga(action) {
  try {
    yield put(setLoading(true));
    console.log("fetching for patient : ",action.payload);
    
    const data = yield call(fetchDetailsAPI, action.payload);
    yield put(setSelectedPatientDetails(data));
    yield put(setLoading(false));
    console.log("Details fetched and stored in Redux:", data);
  } catch (error) {
    console.error("Failed to fetch details", error);
  }
}

// --- Watcher Saga ---
export default function* rootSaga() {
  yield takeLatest(fetchTestPatients.type, fetchTestPatientsSaga); 
  
  yield takeLatest(fetchPatients.type, fetchPatientsSaga);
  yield takeLatest(prefetchPatients.type, prefetchPatientsSaga); 
  yield takeLatest(fetchAppointments.type, fetchAppointmentsSaga);
  yield takeLatest(fetchMedicalRecords.type, fetchMedicalRecordsSaga);

  yield takeEvery(submitPatientForm.type, submitFormSaga);
  yield takeEvery('healthcare/setNetworkStatus', function*(action) {
    if (action.payload === true) {
      yield call(flushQueueSaga);
    }
  });

  yield takeLatest(fetchPatientDetails.type, fetchDetailsSaga);
}