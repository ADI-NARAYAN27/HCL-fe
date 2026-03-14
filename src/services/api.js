import axios from 'axios';
import {
  mockGoalsByEmail,
  mockHealthTips,
  mockPatients,
  mockProfilesByEmail,
  mockReminders,
  mockUsers,
  storageKeys,
} from '../data/mockData';
import { logError, logInfo, logWarning } from '../utils/logger';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000';

// The axios instance is configured now so backend integration later is a small
// implementation change instead of a structural rewrite.
export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 8000,
});

// Request interceptor shows where JWT tokens will be attached once the Express
// backend validates Authorization headers on protected endpoints.
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem(storageKeys.token);

    logInfo(`API request start: ${config.method?.toUpperCase()} ${config.url}`);

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => {
    logError('Failed to prepare API request', error);
    return Promise.reject(error);
  },
);

// Response interceptor is ready for future backend use and keeps logging
// consistent when the app starts hitting real Express routes.
apiClient.interceptors.response.use(
  (response) => {
    logInfo(`API response received: ${response.status} ${response.config.url}`);
    return response;
  },
  (error) => {
    logError('API response error', error);
    return Promise.reject(error);
  },
);

// These helpers manage local persistence so the UI behaves like a live app.
function readStorage(key, fallbackValue) {
  const rawValue = localStorage.getItem(key);

  if (!rawValue) {
    return fallbackValue;
  }

  try {
    return JSON.parse(rawValue);
  } catch (error) {
    logWarning(`Failed to parse localStorage key: ${key}`, error);
    return fallbackValue;
  }
}

function writeStorage(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function ensureSeededStorage() {
  if (!localStorage.getItem(storageKeys.users)) {
    writeStorage(storageKeys.users, mockUsers);
  }

  if (!localStorage.getItem(storageKeys.goals)) {
    writeStorage(storageKeys.goals, mockGoalsByEmail);
  }

  if (!localStorage.getItem(storageKeys.profiles)) {
    writeStorage(storageKeys.profiles, mockProfilesByEmail);
  }
}

// simulateApiDelay keeps the async experience realistic so loading states,
// retries, and error handling can be exercised before the real backend exists.
function simulateApiDelay(payload, delay = 500) {
  return new Promise((resolve) => {
    setTimeout(() => resolve(payload), delay);
  });
}

// buildError normalizes thrown values so page-level error UIs can display
// friendly messages and engineers still get useful logs in the console.
function buildError(message, code = 'UNKNOWN_ERROR') {
  const error = new Error(message);
  error.code = code;
  return error;
}

ensureSeededStorage();

// registerUser will later POST to /api/auth/register on the Node.js backend.
// For now it stores a new mock account locally and returns a simulated JWT.
export async function registerUser(payload) {
  try {
    logInfo('Submitting registration request', payload.email);
    console.log('Starting registration request for:', payload.email);

    const users = readStorage(storageKeys.users, mockUsers);
    const existingUser = users.find(
      (user) => user.email === payload.email.trim().toLowerCase(),
    );

    if (existingUser) {
      throw buildError('An account with this email already exists.', 'DUPLICATE_EMAIL');
    }

    const newUser = {
      id: `user-${Date.now()}`,
      name: payload.name.trim(),
      email: payload.email.trim().toLowerCase(),
      password: payload.password,
      role: payload.role,
      consent: payload.consent,
    };

    const profiles = readStorage(storageKeys.profiles, mockProfilesByEmail);
    const goals = readStorage(storageKeys.goals, mockGoalsByEmail);

    writeStorage(storageKeys.users, [...users, newUser]);
    writeStorage(storageKeys.profiles, {
      ...profiles,
      [newUser.email]: {
        name: newUser.name,
        allergies: '',
        medications: '',
        healthNotes: '',
      },
    });
    writeStorage(storageKeys.goals, {
      ...goals,
      [newUser.email]: [],
    });

    const responsePayload = {
      token: `mock-jwt-${newUser.id}`,
      user: {
        id: newUser.id,
        name: newUser.name,
        email: newUser.email,
        role: newUser.role,
      },
    };

    // Real backend integration point:
    // return (await apiClient.post('/api/auth/register', payload)).data;
    return await simulateApiDelay(responsePayload);
  } catch (error) {
    logError('Registration failed', error);
    throw error;
  }
}

// loginUser will later POST credentials to /api/auth/login and receive a JWT
// from Express. The current mock flow validates against localStorage instead.
export async function loginUser(payload) {
  try {
    logInfo('Submitting login request', payload.email);
    console.log('Starting login request for:', payload.email);

    const users = readStorage(storageKeys.users, mockUsers);
    const matchedUser = users.find(
      (user) =>
        user.email === payload.email.trim().toLowerCase() &&
        user.password === payload.password,
    );

    if (!matchedUser) {
      throw buildError('Invalid email or password.', 'AUTH_FAILED');
    }

    const responsePayload = {
      token: `mock-jwt-${matchedUser.id}`,
      user: {
        id: matchedUser.id,
        name: matchedUser.name,
        email: matchedUser.email,
        role: matchedUser.role,
      },
    };

    // Real backend integration point:
    // return (await apiClient.post('/api/auth/login', payload)).data;
    return await simulateApiDelay(responsePayload);
  } catch (error) {
    logError('Login failed', error);
    throw error;
  }
}

// getDashboardData maps to GET /api/dashboard and returns the patient view that
// a backend would usually assemble from goals, reminders, and profile records.
export async function getDashboardData(email) {
  try {
    logInfo('Fetching dashboard data...', email);
    console.log('Fetching dashboard data...');

    const goalsByEmail = readStorage(storageKeys.goals, mockGoalsByEmail);
    const goalHistory = goalsByEmail[email] ?? [];
    const latestEntry = goalHistory[goalHistory.length - 1];

    const goalSummary = [
      {
        title: 'Steps',
        value: latestEntry?.steps ?? 0,
        target: 10000,
        unit: 'steps',
      },
      {
        title: 'Sleep',
        value: latestEntry?.sleep ?? 0,
        target: 8,
        unit: 'hours',
      },
      {
        title: 'Water Intake',
        value: latestEntry?.water ?? 0,
        target: 3,
        unit: 'liters',
      },
    ];

    const responsePayload = {
      goalSummary,
      reminders: mockReminders,
      healthTip: mockHealthTips[new Date().getDate() % mockHealthTips.length],
    };

    // Real backend integration point:
    // return (await apiClient.get('/api/dashboard')).data;
    return await simulateApiDelay(responsePayload);
  } catch (error) {
    logError('Failed to fetch dashboard data', error);
    throw buildError('Something went wrong. Please try again.', 'DASHBOARD_FETCH_FAILED');
  }
}

// getGoals maps to GET /api/goals and provides the goal history shown in the UI.
export async function getGoals(email) {
  try {
    logInfo('Fetching goal history...', email);
    console.log('Fetching goal history...');

    const goalsByEmail = readStorage(storageKeys.goals, mockGoalsByEmail);

    // Real backend integration point:
    // return (await apiClient.get('/api/goals')).data;
    return await simulateApiDelay(goalsByEmail[email] ?? []);
  } catch (error) {
    logError('Failed to fetch goals', error);
    throw buildError('Failed to load goal history.', 'GOALS_FETCH_FAILED');
  }
}

// createGoalEntry will later POST a new health metric entry to /api/goals.
// Until then it writes to localStorage so the page remains interactive.
export async function createGoalEntry(email, payload) {
  try {
    logInfo('Saving goal entry...', payload);
    console.log('Submitting goal tracker form...', payload);

    const goalsByEmail = readStorage(storageKeys.goals, mockGoalsByEmail);
    const existingGoals = goalsByEmail[email] ?? [];
    const newEntry = {
      id: `goal-entry-${Date.now()}`,
      date: new Date().toISOString().split('T')[0],
      steps: Number(payload.steps),
      sleep: Number(payload.sleep),
      water: Number(payload.water),
    };

    const updatedGoals = {
      ...goalsByEmail,
      [email]: [...existingGoals, newEntry],
    };

    writeStorage(storageKeys.goals, updatedGoals);

    // Real backend integration point:
    // return (await apiClient.post('/api/goals', payload)).data;
    return await simulateApiDelay(newEntry);
  } catch (error) {
    logError('Failed to create goal entry', error);
    throw buildError('Unable to save your wellness data right now.', 'GOAL_CREATE_FAILED');
  }
}

// getProfile maps to GET /api/profile and reads the editable profile details.
export async function getProfile(email) {
  try {
    logInfo('Fetching profile...', email);
    console.log('Fetching profile...');

    const profiles = readStorage(storageKeys.profiles, mockProfilesByEmail);

    // Real backend integration point:
    // return (await apiClient.get('/api/profile')).data;
    return await simulateApiDelay(
      profiles[email] ?? {
        name: '',
        allergies: '',
        medications: '',
        healthNotes: '',
      },
    );
  } catch (error) {
    logError('Failed to fetch profile', error);
    throw buildError('Failed to load profile data.', 'PROFILE_FETCH_FAILED');
  }
}

// updateProfile will later PUT form data to /api/profile on the Node backend.
export async function updateProfile(email, payload) {
  try {
    logInfo('Updating profile...', payload);
    console.log('Submitting profile form...', payload);

    const profiles = readStorage(storageKeys.profiles, mockProfilesByEmail);
    const updatedProfiles = {
      ...profiles,
      [email]: {
        name: payload.name.trim(),
        allergies: payload.allergies.trim(),
        medications: payload.medications.trim(),
        healthNotes: payload.healthNotes.trim(),
      },
    };

    writeStorage(storageKeys.profiles, updatedProfiles);

    // Real backend integration point:
    // return (await apiClient.put('/api/profile', payload)).data;
    return await simulateApiDelay(updatedProfiles[email]);
  } catch (error) {
    logError('Failed to update profile', error);
    throw buildError('Unable to update profile right now.', 'PROFILE_UPDATE_FAILED');
  }
}

// getProviderPatients maps to GET /api/provider/patients and returns the
// provider-facing patient monitoring cards.
export async function getProviderPatients() {
  try {
    logInfo('Fetching provider patient list...');
    console.log('Fetching provider patient list...');

    // Real backend integration point:
    // return (await apiClient.get('/api/provider/patients')).data;
    return await simulateApiDelay(mockPatients);
  } catch (error) {
    logError('Failed to fetch assigned patients', error);
    throw buildError('Failed to load patient list.', 'PROVIDER_PATIENTS_FETCH_FAILED');
  }
}
