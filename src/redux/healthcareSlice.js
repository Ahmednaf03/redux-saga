import { createSlice, createAction } from '@reduxjs/toolkit';

// --- Trigger Actions (For the Saga) ---
export const fetchPatients = createAction('healthcare/fetchPatients'); 
export const prefetchPatients = createAction('healthcare/prefetchPatients'); 
export const fetchAppointments = createAction('healthcare/fetchAppointments'); 
export const fetchMedicalRecords = createAction('healthcare/fetchMedicalRecords'); 
export const submitPatientForm = createAction('healthcare/submitPatientForm'); 
export const fetchPatientDetails = createAction('healthcare/fetchPatientDetails'); 
// NEW: Trigger for our caching test
export const fetchTestPatients = createAction('healthcare/fetchTestPatients'); 

// --- The Vault ---
const healthcareSlice = createSlice({
  name: 'healthcare',
  initialState: {
    // Core Data 
    patientsByPage: {}, 
    currentPage: 1, 
    appointments: [],
    medicalRecords: [],
    formSubmissions: [],
    
    // NEW: Isolated state just for the caching test
    testPatients: [],
    
    // Feature 2: Offline Queue States
    offlineQueue: [],
    isOnline: navigator.onLine,

    // Feature 3: Request Cancellation State
    selectedPatientDetails: null,
    
    // Global UI States 
    isLoading: false,
    error: null,
    syncStatus: 'Online' 
  },
  reducers: {
    setPatientsPage: (state, action) => { 
      const { page, data } = action.payload;
      state.patientsByPage[page] = data; 
    },
    setPage: (state, action) => { state.currentPage = action.payload; }, 

    setAppointments: (state, action) => { state.appointments = action.payload; },
    setMedicalRecords: (state, action) => { state.medicalRecords = action.payload; },
    addFormSubmission: (state, action) => { state.formSubmissions.push(action.payload); },
    
    // NEW: Reducer to save the test patients
    setTestPatients: (state, action) => { state.testPatients = action.payload; },

    // Feature 2: Queue Reducers
    addToQueue: (state, action) => { state.offlineQueue.push(action.payload); },
    clearQueue: (state) => { state.offlineQueue = []; },
    setNetworkStatus: (state, action) => { state.isOnline = action.payload; },

    // Feature 3: Selected Patient Reducer
    setSelectedPatientDetails: (state, action) => { state.selectedPatientDetails = action.payload; },

    setLoading: (state, action) => { state.isLoading = action.payload; },
    setError: (state, action) => { 
      state.error = action.payload; 
      state.isLoading = false; 
    },
    setSyncStatus: (state, action) => { state.syncStatus = action.payload; }
  }
});

export const { 
  setPatientsPage, setPage, setAppointments, setMedicalRecords,
  addToQueue, clearQueue, setNetworkStatus, setSelectedPatientDetails,
  addFormSubmission, setTestPatients, setLoading, setError, setSyncStatus 
} = healthcareSlice.actions;

export default healthcareSlice.reducer;