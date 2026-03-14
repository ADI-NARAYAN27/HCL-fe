// This file holds all mock content required to make the frontend usable before
// the Node.js + Express + MongoDB backend is connected by teammates.

export const storageKeys = {
  token: 'healthcarePortalToken',
  authUser: 'healthcarePortalAuthUser',
  users: 'healthcarePortalUsers',
  profiles: 'healthcarePortalProfiles',
  goals: 'healthcarePortalGoals',
};

// These mock accounts let reviewers log in immediately without needing a backend.
// A real backend will never store passwords in plain text; they will be hashed.
export const mockUsers = [
  {
    id: 'user-patient-1',
    name: 'Aarav Mehta',
    email: 'patient@wellness.test',
    password: 'patient123',
    role: 'patient',
    consent: true,
  },
  {
    id: 'user-provider-1',
    name: 'Dr. Neha Sharma',
    email: 'provider@wellness.test',
    password: 'provider123',
    role: 'provider',
    consent: true,
  },
];

// Goal history entries are intentionally date-based so the Goal Tracker page can
// show both the latest snapshot and a realistic activity log.
export const mockGoalsByEmail = {
  'patient@wellness.test': [
    {
      id: 'goal-entry-1',
      date: '2026-03-12',
      steps: 7500,
      sleep: 7.2,
      water: 2.4,
    },
    {
      id: 'goal-entry-2',
      date: '2026-03-13',
      steps: 9100,
      sleep: 7.8,
      water: 2.8,
    },
    {
      id: 'goal-entry-3',
      date: '2026-03-14',
      steps: 10200,
      sleep: 8.1,
      water: 3,
    },
  ],
};

// Reminders represent preventive care actions that the future backend can drive
// from provider schedules, care plans, or rules stored in MongoDB.
export const mockReminders = [
  {
    id: 'reminder-1',
    title: 'Annual Blood Test',
    date: 'May 20',
    category: 'Lab Screening',
    status: 'Upcoming',
  },
  {
    id: 'reminder-2',
    title: 'Dental Cleaning',
    date: 'June 04',
    category: 'Preventive Visit',
    status: 'Scheduled',
  },
  {
    id: 'reminder-3',
    title: 'Eye Examination',
    date: 'July 11',
    category: 'Vision Care',
    status: 'Pending Confirmation',
  },
];

// Tips are rotated on the patient dashboard to keep the interface feeling alive
// even while the app is still running on mock data only.
export const mockHealthTips = [
  {
    id: 'tip-1',
    title: 'Hydration Matters',
    description:
      'Aim for steady hydration across the day instead of drinking most of your water late in the evening.',
  },
  {
    id: 'tip-2',
    title: 'Protect Sleep Quality',
    description:
      'A consistent bedtime can improve recovery, mood, and long-term preventive health outcomes.',
  },
  {
    id: 'tip-3',
    title: 'Build Short Walk Breaks',
    description:
      'Three 10-minute walks can be as useful as one long session for keeping activity levels on track.',
  },
];

// Provider cards let the provider dashboard demonstrate monitoring and
// compliance views before real patient records are returned from Express APIs.
export const mockPatients = [
  {
    id: 'assigned-patient-1',
    name: 'Aarav Mehta',
    steps: 10200,
    sleep: 8.1,
    complianceStatus: 'Goal Met',
    reminderStatus: 'On Track',
  },
  {
    id: 'assigned-patient-2',
    name: 'Priya Nair',
    steps: 6200,
    sleep: 6.4,
    complianceStatus: 'Needs Attention',
    reminderStatus: 'Missed Preventive Checkup',
  },
  {
    id: 'assigned-patient-3',
    name: 'Rohan Kapoor',
    steps: 8800,
    sleep: 7,
    complianceStatus: 'Near Goal',
    reminderStatus: 'Follow-up Due',
  },
];

// Profiles back the editable profile form. The backend will eventually load and
// save this information from MongoDB using the authenticated user id.
export const mockProfilesByEmail = {
  'patient@wellness.test': {
    name: 'Aarav Mehta',
    allergies: 'Peanuts',
    medications: 'Vitamin D supplement',
    healthNotes: 'Working on improving sleep consistency and hydration.',
  },
  'provider@wellness.test': {
    name: 'Dr. Neha Sharma',
    allergies: 'None',
    medications: 'None',
    healthNotes: 'Family physician focused on preventive care programs.',
  },
};

// Static public health content is intentionally separate from dashboards so the
// page can remain publicly accessible without authentication.
export const publicHealthSections = [
  {
    id: 'public-health-1',
    title: 'COVID-19 Updates',
    description:
      'Stay current with vaccination guidance, home isolation rules when symptomatic, and mask use in crowded high-risk settings.',
  },
  {
    id: 'public-health-2',
    title: 'Seasonal Flu Prevention',
    description:
      'Annual flu shots, proper hand hygiene, and early rest when symptoms start remain key preventive actions during flu season.',
  },
  {
    id: 'public-health-3',
    title: 'Mental Health Awareness',
    description:
      'Preventive care includes mental wellbeing. Early support for stress, anxiety, and burnout improves overall health outcomes.',
  },
];
