import { useEffect, useState } from 'react';
import ErrorAlert from '../components/ErrorAlert';
import EmptyState from '../components/EmptyState';
import LoadingSpinner from '../components/LoadingSpinner';
import PortalLayout from '../components/PortalLayout';
import { useAuth } from '../context/AuthContext';
import { createGoalEntry, getGoals } from '../services/api';
import { logError, logInfo } from '../utils/logger';

function GoalTracker() {
  const { currentUser } = useAuth();

  // goalForm stores the user's latest input values for steps, sleep, and water.
  const [goalForm, setGoalForm] = useState({
    steps: '',
    sleep: '',
    water: '',
  });
  // goalHistory keeps a list of past wellness entries for the authenticated user.
  const [goalHistory, setGoalHistory] = useState([]);
  // validationErrors keeps inline feedback for invalid numeric inputs.
  const [validationErrors, setValidationErrors] = useState({});
  // errorMessage displays API failures on the page.
  const [errorMessage, setErrorMessage] = useState('');
  // successMessage confirms that a new entry was saved correctly.
  const [successMessage, setSuccessMessage] = useState('');
  // isLoading controls the initial data loading state.
  const [isLoading, setIsLoading] = useState(true);
  // isSubmitting prevents duplicate goal submissions.
  const [isSubmitting, setIsSubmitting] = useState(false);

  const latestEntry = goalHistory[goalHistory.length - 1];

  // fetchGoalHistory loads all logged wellness entries from the service layer.
  async function fetchGoalHistory() {
    try {
      setIsLoading(true);
      setErrorMessage('');
      logInfo('Goal history fetch started', currentUser?.email);
      const response = await getGoals(currentUser.email);
      setGoalHistory(response);
    } catch (error) {
      logError('Goal history fetch failed', error);
      setErrorMessage(error.message || 'Something went wrong. Please try again.');
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    fetchGoalHistory();
  }, []);

  // handleChange tracks new form values and clears validation feedback as users type.
  function handleChange(event) {
    const { name, value } = event.target;
    setGoalForm((previousState) => ({ ...previousState, [name]: value }));
    setValidationErrors((previousErrors) => ({ ...previousErrors, [name]: '' }));
    setSuccessMessage('');
    setErrorMessage('');
  }

  // validateForm checks required numeric fields before sending data to the API.
  function validateForm() {
    const nextErrors = {};

    if (!goalForm.steps || Number(goalForm.steps) <= 0) {
      nextErrors.steps = 'Enter a valid step count.';
    }

    if (!goalForm.sleep || Number(goalForm.sleep) <= 0) {
      nextErrors.sleep = 'Enter a valid sleep duration.';
    }

    if (!goalForm.water || Number(goalForm.water) <= 0) {
      nextErrors.water = 'Enter a valid water intake value.';
    }

    setValidationErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  // handleSubmit creates a new wellness entry and updates the visible history.
  async function handleSubmit(event) {
    event.preventDefault();
    logInfo('Goal tracker form submission started', goalForm);
    console.log('Submitting goal tracker form...');

    if (!validateForm()) {
      return;
    }

    try {
      setIsSubmitting(true);
      setErrorMessage('');
      const newEntry = await createGoalEntry(currentUser.email, goalForm);
      setGoalHistory((previousState) => [...previousState, newEntry]);
      setGoalForm({
        steps: '',
        sleep: '',
        water: '',
      });
      setSuccessMessage('Wellness progress saved successfully.');
    } catch (error) {
      logError('Goal tracker submission failed', error);
      setErrorMessage(error.message || 'Something went wrong. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <PortalLayout title="Track daily wellness goals">
      <section className="panel-card p-6 lg:p-8">
        <h1 className="text-3xl font-semibold text-slate-900">Goal Tracker</h1>
        <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-600">
          Log daily progress for steps, sleep, and hydration. These entries are currently
          stored locally and will later sync to the Node.js API at <code>/api/goals</code>.
        </p>
      </section>

      {isLoading ? (
        <LoadingSpinner label="Loading your goal history..." />
      ) : (
        <>
          <section className="grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
            <article className="panel-card p-6">
              <h2 className="panel-heading">Log Today's Progress</h2>
              <ErrorAlert title="Goal Tracker Error" message={errorMessage} />
              {successMessage ? (
                <div className="mt-4 rounded-2xl border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700">
                  {successMessage}
                </div>
              ) : null}

              <form onSubmit={handleSubmit} className="mt-6 grid gap-4">
                <div>
                  <label htmlFor="steps" className="mb-2 block text-sm font-medium text-slate-700">
                    Steps
                  </label>
                  <input
                    id="steps"
                    name="steps"
                    type="number"
                    value={goalForm.steps}
                    onChange={handleChange}
                    className="form-input"
                    placeholder="e.g. 8500"
                  />
                  {validationErrors.steps ? (
                    <p className="mt-2 text-sm text-rose-600">{validationErrors.steps}</p>
                  ) : null}
                </div>

                <div>
                  <label htmlFor="sleep" className="mb-2 block text-sm font-medium text-slate-700">
                    Sleep (hours)
                  </label>
                  <input
                    id="sleep"
                    name="sleep"
                    type="number"
                    step="0.1"
                    value={goalForm.sleep}
                    onChange={handleChange}
                    className="form-input"
                    placeholder="e.g. 7.5"
                  />
                  {validationErrors.sleep ? (
                    <p className="mt-2 text-sm text-rose-600">{validationErrors.sleep}</p>
                  ) : null}
                </div>

                <div>
                  <label htmlFor="water" className="mb-2 block text-sm font-medium text-slate-700">
                    Water Intake (liters)
                  </label>
                  <input
                    id="water"
                    name="water"
                    type="number"
                    step="0.1"
                    value={goalForm.water}
                    onChange={handleChange}
                    className="form-input"
                    placeholder="e.g. 2.5"
                  />
                  {validationErrors.water ? (
                    <p className="mt-2 text-sm text-rose-600">{validationErrors.water}</p>
                  ) : null}
                </div>

                <button type="submit" disabled={isSubmitting} className="button-primary">
                  {isSubmitting ? 'Saving progress...' : 'Save Progress'}
                </button>
              </form>
            </article>

            <article className="panel-card p-6">
              <h2 className="panel-heading">Latest Snapshot</h2>
              {latestEntry ? (
                <div className="mt-5 grid gap-4 sm:grid-cols-3">
                  <div className="rounded-2xl bg-slate-50 p-4">
                    <p className="text-sm text-slate-500">Steps</p>
                    <p className="mt-2 text-2xl font-semibold text-slate-900">
                      {latestEntry.steps}
                    </p>
                  </div>
                  <div className="rounded-2xl bg-slate-50 p-4">
                    <p className="text-sm text-slate-500">Sleep</p>
                    <p className="mt-2 text-2xl font-semibold text-slate-900">
                      {latestEntry.sleep}h
                    </p>
                  </div>
                  <div className="rounded-2xl bg-slate-50 p-4">
                    <p className="text-sm text-slate-500">Water</p>
                    <p className="mt-2 text-2xl font-semibold text-slate-900">
                      {latestEntry.water}L
                    </p>
                  </div>
                </div>
              ) : (
                <EmptyState
                  title="No goals recorded yet"
                  description="Start by logging today's steps, sleep, and water intake."
                />
              )}
            </article>
          </section>

          <section className="panel-card p-6">
            <div className="mb-5 flex items-center justify-between gap-3">
              <h2 className="panel-heading">Goal History</h2>
              <button type="button" onClick={fetchGoalHistory} className="button-secondary">
                Refresh
              </button>
            </div>

            {goalHistory.length === 0 ? (
              <EmptyState
                title="No goal history yet"
                description="Once entries are logged, your historical progress will appear here."
              />
            ) : (
              <div className="overflow-x-auto">
                <table className="min-w-full text-left text-sm">
                  <thead>
                    <tr className="border-b border-slate-200 text-slate-500">
                      <th className="pb-3 font-medium">Date</th>
                      <th className="pb-3 font-medium">Steps</th>
                      <th className="pb-3 font-medium">Sleep</th>
                      <th className="pb-3 font-medium">Water</th>
                    </tr>
                  </thead>
                  <tbody>
                    {goalHistory
                      .slice()
                      .reverse()
                      .map((entry) => (
                        <tr key={entry.id} className="border-b border-slate-100 last:border-b-0">
                          <td className="py-4 text-slate-700">{entry.date}</td>
                          <td className="py-4 text-slate-700">{entry.steps}</td>
                          <td className="py-4 text-slate-700">{entry.sleep}h</td>
                          <td className="py-4 text-slate-700">{entry.water}L</td>
                        </tr>
                      ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        </>
      )}
    </PortalLayout>
  );
}

export default GoalTracker;
