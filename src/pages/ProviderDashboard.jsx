import { useEffect, useState } from 'react';
import ErrorAlert from '../components/ErrorAlert';
import EmptyState from '../components/EmptyState';
import LoadingSpinner from '../components/LoadingSpinner';
import PortalLayout from '../components/PortalLayout';
import { getProviderPatients } from '../services/api';
import { logError, logInfo } from '../utils/logger';

function ProviderDashboard() {
  // patients stores the assigned patient list that providers monitor.
  const [patients, setPatients] = useState([]);
  // isLoading indicates whether provider data is still being requested.
  const [isLoading, setIsLoading] = useState(true);
  // errorMessage communicates provider dashboard failures to the user.
  const [errorMessage, setErrorMessage] = useState('');

  const dashboardStats = {
    totalPatients: patients.length,
    goalMetCount: patients.filter((patient) => patient.complianceStatus === 'Goal Met').length,
    attentionNeeded: patients.filter(
      (patient) =>
        patient.complianceStatus === 'Needs Attention' ||
        patient.reminderStatus === 'Missed Preventive Checkup',
    ).length,
  };

  // fetchPatients loads the provider view from the service layer.
  async function fetchPatients() {
    try {
      setIsLoading(true);
      setErrorMessage('');
      logInfo('Provider dashboard fetch started');
      const response = await getProviderPatients();
      setPatients(response);
    } catch (error) {
      logError('Provider dashboard fetch failed', error);
      setErrorMessage(error.message || 'Something went wrong. Please try again.');
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    fetchPatients();
  }, []);

  return (
    <PortalLayout title="Provider patient overview">
      <section className="panel-card p-6 lg:p-8">
        <h1 className="text-3xl font-semibold text-slate-900">Assigned patients</h1>
        <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-600">
          Review wellness metrics and preventive care compliance for patients currently
          assigned to your care program.
        </p>
      </section>

      <ErrorAlert title="Provider Dashboard Error" message={errorMessage} />

      {isLoading ? (
        <LoadingSpinner label="Loading assigned patients..." />
      ) : (
        <>
          <section className="grid gap-4 md:grid-cols-3">
            <article className="panel-card p-5">
              <p className="text-sm font-medium text-slate-500">Assigned Patients</p>
              <p className="mt-3 text-3xl font-semibold text-slate-900">
                {dashboardStats.totalPatients}
              </p>
            </article>
            <article className="panel-card p-5">
              <p className="text-sm font-medium text-slate-500">Goals Met</p>
              <p className="mt-3 text-3xl font-semibold text-green-600">
                {dashboardStats.goalMetCount}
              </p>
            </article>
            <article className="panel-card p-5">
              <p className="text-sm font-medium text-slate-500">Attention Needed</p>
              <p className="mt-3 text-3xl font-semibold text-amber-600">
                {dashboardStats.attentionNeeded}
              </p>
            </article>
          </section>

          <section className="panel-card p-6">
            <div className="mb-5 flex items-center justify-between gap-3">
              <h2 className="panel-heading">Patient Compliance Snapshot</h2>
              <button type="button" onClick={fetchPatients} className="button-secondary">
                Refresh
              </button>
            </div>

            {patients.length === 0 ? (
              <EmptyState
                title="No patients assigned yet"
                description="Assigned patient cards will appear here once the backend returns provider data."
              />
            ) : (
              <div className="grid gap-4 xl:grid-cols-2">
                {patients.map((patient) => {
                  const badgeClass =
                    patient.complianceStatus === 'Goal Met'
                      ? 'bg-green-100 text-green-700'
                      : patient.complianceStatus === 'Needs Attention'
                        ? 'bg-amber-100 text-amber-700'
                        : 'bg-blue-100 text-blue-700';

                  return (
                    <article key={patient.id} className="rounded-3xl border border-slate-200 p-5">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <h3 className="text-lg font-semibold text-slate-900">{patient.name}</h3>
                          <p className="mt-1 text-sm text-slate-500">
                            Daily wellness metrics and preventive adherence
                          </p>
                        </div>
                        <span className={`rounded-full px-3 py-1 text-xs font-semibold ${badgeClass}`}>
                          {patient.complianceStatus}
                        </span>
                      </div>

                      <div className="mt-5 grid gap-3 sm:grid-cols-2">
                        <div className="rounded-2xl bg-slate-50 p-4">
                          <p className="text-sm text-slate-500">Steps</p>
                          <p className="mt-1 text-xl font-semibold text-slate-900">
                            {patient.steps}
                          </p>
                        </div>
                        <div className="rounded-2xl bg-slate-50 p-4">
                          <p className="text-sm text-slate-500">Sleep</p>
                          <p className="mt-1 text-xl font-semibold text-slate-900">
                            {patient.sleep} hours
                          </p>
                        </div>
                      </div>

                      <div className="mt-5 rounded-2xl bg-blue-50 px-4 py-3">
                        <p className="text-sm font-medium text-blue-700">
                          Preventive care status: {patient.reminderStatus}
                        </p>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </section>
        </>
      )}
    </PortalLayout>
  );
}

export default ProviderDashboard;
