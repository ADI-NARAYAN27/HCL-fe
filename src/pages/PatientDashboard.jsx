import { useEffect, useState } from 'react';
import GoalCard from '../components/GoalCard';
import ReminderCard from '../components/ReminderCard';
import HealthTip from '../components/HealthTip';
import ErrorAlert from '../components/ErrorAlert';
import LoadingSpinner from '../components/LoadingSpinner';
import PortalLayout from '../components/PortalLayout';
import { useAuth } from '../context/AuthContext';
import { getDashboardData } from '../services/api';
import { logError, logInfo } from '../utils/logger';

function PatientDashboard() {
  const { currentUser } = useAuth();

  // dashboardData stores the patient-facing metrics, reminders, and tip content.
  const [dashboardData, setDashboardData] = useState(null);
  // isLoading drives the loading spinner while dashboard data is requested.
  const [isLoading, setIsLoading] = useState(true);
  // errorMessage surfaces any failed dashboard request in a friendly way.
  const [errorMessage, setErrorMessage] = useState('');

  // fetchDashboard loads the current patient's dashboard widgets from the API layer.
  async function fetchDashboard() {
    try {
      setIsLoading(true);
      setErrorMessage('');
      logInfo('Patient dashboard fetch started', currentUser?.email);
      const response = await getDashboardData(currentUser.email);
      setDashboardData(response);
    } catch (error) {
      logError('Patient dashboard fetch failed', error);
      setErrorMessage(error.message || 'Something went wrong. Please try again.');
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    fetchDashboard();
  }, []);

  return (
    <PortalLayout title="Patient wellness overview">
      <section className="panel-card p-6 lg:p-8">
        <p className="text-sm font-medium text-blue-600">Welcome back, {currentUser?.name}</p>
        <h1 className="mt-2 text-3xl font-semibold text-slate-900">Your preventive care hub</h1>
        <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-600">
          Track daily goals, stay ahead of screenings, and build healthier routines with a
          dashboard designed for long-term wellness support.
        </p>
      </section>

      <ErrorAlert title="Dashboard Error" message={errorMessage} />

      {isLoading ? (
        <LoadingSpinner label="Loading your dashboard..." />
      ) : (
        <>
          <section>
            <div className="mb-4 flex items-center justify-between gap-3">
              <h2 className="panel-heading">Wellness Goals</h2>
              <button type="button" onClick={fetchDashboard} className="button-secondary">
                Refresh
              </button>
            </div>
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {dashboardData?.goalSummary?.map((goal) => (
                <GoalCard key={goal.title} {...goal} />
              ))}
            </div>
          </section>

          <section className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
            <div className="panel-card p-6">
              <h2 className="panel-heading">Preventive Reminders</h2>
              <div className="mt-5 grid gap-4">
                {dashboardData?.reminders?.map((reminder) => (
                  <ReminderCard key={reminder.id} {...reminder} />
                ))}
              </div>
            </div>

            <HealthTip {...dashboardData?.healthTip} />
          </section>
        </>
      )}
    </PortalLayout>
  );
}

export default PatientDashboard;
