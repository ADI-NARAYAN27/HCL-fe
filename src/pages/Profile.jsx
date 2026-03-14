import { useEffect, useState } from 'react';
import ErrorAlert from '../components/ErrorAlert';
import LoadingSpinner from '../components/LoadingSpinner';
import PortalLayout from '../components/PortalLayout';
import { useAuth } from '../context/AuthContext';
import { getProfile, updateProfile } from '../services/api';
import { logError, logInfo } from '../utils/logger';

function Profile() {
  const { currentUser } = useAuth();

  // profileForm stores the editable values shown in the profile form.
  const [profileForm, setProfileForm] = useState({
    name: '',
    allergies: '',
    medications: '',
    healthNotes: '',
  });
  // validationErrors stores field-level validation feedback.
  const [validationErrors, setValidationErrors] = useState({});
  // errorMessage is shown when loading or saving the profile fails.
  const [errorMessage, setErrorMessage] = useState('');
  // successMessage confirms successful profile updates.
  const [successMessage, setSuccessMessage] = useState('');
  // isLoading covers initial profile fetches.
  const [isLoading, setIsLoading] = useState(true);
  // isSaving disables the submit button during profile updates.
  const [isSaving, setIsSaving] = useState(false);

  // fetchProfile loads the authenticated user's profile details from the API layer.
  async function fetchProfile() {
    try {
      setIsLoading(true);
      setErrorMessage('');
      logInfo('Profile fetch started', currentUser?.email);
      const response = await getProfile(currentUser.email);
      setProfileForm(response);
    } catch (error) {
      logError('Profile fetch failed', error);
      setErrorMessage(error.message || 'Something went wrong. Please try again.');
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    fetchProfile();
  }, []);

  // handleChange updates the field currently being edited and clears old errors.
  function handleChange(event) {
    const { name, value } = event.target;
    setProfileForm((previousState) => ({ ...previousState, [name]: value }));
    setValidationErrors((previousErrors) => ({ ...previousErrors, [name]: '' }));
    setSuccessMessage('');
    setErrorMessage('');
  }

  // validateForm enforces the minimum required profile fields before save.
  function validateForm() {
    const nextErrors = {};

    if (!profileForm.name.trim()) {
      nextErrors.name = 'Name is required.';
    }

    setValidationErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  // handleSubmit persists profile changes through the placeholder API service.
  async function handleSubmit(event) {
    event.preventDefault();
    logInfo('Profile form submission started', currentUser?.email);
    console.log('Submitting profile form...');

    if (!validateForm()) {
      return;
    }

    try {
      setIsSaving(true);
      setErrorMessage('');
      const response = await updateProfile(currentUser.email, profileForm);
      setProfileForm(response);
      setSuccessMessage('Profile updated successfully.');
    } catch (error) {
      logError('Profile update failed', error);
      setErrorMessage(error.message || 'Something went wrong. Please try again.');
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <PortalLayout title="Personal health profile">
      {isLoading ? (
        <LoadingSpinner label="Loading your profile..." />
      ) : (
        <section className="panel-card p-6 lg:p-8">
          <h1 className="text-3xl font-semibold text-slate-900">Profile</h1>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-600">
            Keep care-relevant details current so the future backend can sync your account
            across dashboards, reminders, and provider views.
          </p>

          <div className="mt-6 space-y-4">
            <ErrorAlert title="Profile Error" message={errorMessage} />
            {successMessage ? (
              <div className="rounded-2xl border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700">
                {successMessage}
              </div>
            ) : null}
          </div>

          <form onSubmit={handleSubmit} className="mt-8 grid gap-5">
            <div>
              <label htmlFor="name" className="mb-2 block text-sm font-medium text-slate-700">
                Name
              </label>
              <input
                id="name"
                name="name"
                value={profileForm.name}
                onChange={handleChange}
                className="form-input"
              />
              {validationErrors.name ? (
                <p className="mt-2 text-sm text-rose-600">{validationErrors.name}</p>
              ) : null}
            </div>

            <div>
              <label htmlFor="allergies" className="mb-2 block text-sm font-medium text-slate-700">
                Allergies
              </label>
              <input
                id="allergies"
                name="allergies"
                value={profileForm.allergies}
                onChange={handleChange}
                className="form-input"
                placeholder="List known allergies"
              />
            </div>

            <div>
              <label htmlFor="medications" className="mb-2 block text-sm font-medium text-slate-700">
                Medications
              </label>
              <input
                id="medications"
                name="medications"
                value={profileForm.medications}
                onChange={handleChange}
                className="form-input"
                placeholder="List active medications"
              />
            </div>

            <div>
              <label htmlFor="healthNotes" className="mb-2 block text-sm font-medium text-slate-700">
                Health Notes
              </label>
              <textarea
                id="healthNotes"
                name="healthNotes"
                rows="5"
                value={profileForm.healthNotes}
                onChange={handleChange}
                className="form-input resize-none"
                placeholder="Capture preventive goals, symptoms, or care notes"
              />
            </div>

            <button type="submit" disabled={isSaving} className="button-primary w-full sm:w-fit">
              {isSaving ? 'Saving changes...' : 'Save Profile'}
            </button>
          </form>
        </section>
      )}
    </PortalLayout>
  );
}

export default Profile;
