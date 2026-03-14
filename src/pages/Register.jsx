import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import ErrorAlert from '../components/ErrorAlert';
import { useAuth } from '../context/AuthContext';
import { logError, logInfo } from '../utils/logger';

function Register() {
  const navigate = useNavigate();
  const { register } = useAuth();

  // formData keeps track of every registration field, including role selection
  // and the consent checkbox required for healthcare data usage.
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    role: 'patient',
    consent: false,
  });
  // validationErrors contains field-specific feedback for invalid inputs.
  const [validationErrors, setValidationErrors] = useState({});
  // submissionError shows user-friendly API or auth failures above the form.
  const [submissionError, setSubmissionError] = useState('');
  // isSubmitting disables the form while the mocked register endpoint runs.
  const [isSubmitting, setIsSubmitting] = useState(false);

  // handleChange updates the relevant field and clears stale validation errors.
  function handleChange(event) {
    const { name, value, type, checked } = event.target;
    setFormData((previousState) => ({
      ...previousState,
      [name]: type === 'checkbox' ? checked : value,
    }));
    setValidationErrors((previousErrors) => ({ ...previousErrors, [name]: '' }));
    setSubmissionError('');
  }

  // validateForm performs required-field checks before the frontend attempts
  // to send registration data to the placeholder API service.
  function validateForm() {
    const nextErrors = {};

    if (!formData.name.trim()) {
      nextErrors.name = 'Name is required.';
    }

    if (!formData.email.trim()) {
      nextErrors.email = 'Email is required.';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    if (!formData.password.trim()) {
      nextErrors.password = 'Password is required.';
    } else if (formData.password.length < 8) {
      nextErrors.password = 'Password must be at least 8 characters long.';
    }

    if (!formData.consent) {
      nextErrors.consent = 'You must consent to healthcare data usage to continue.';
    }

    setValidationErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  // handleSubmit registers the new user, stores the mock JWT via AuthContext,
  // and redirects to the correct dashboard based on the chosen role.
  async function handleSubmit(event) {
    event.preventDefault();
    logInfo('Registration form submission started', formData.email);
    console.log('Submitting registration form...');

    if (!validateForm()) {
      return;
    }

    try {
      setIsSubmitting(true);
      setSubmissionError('');
      const newUser = await register(formData);
      navigate(newUser.role === 'provider' ? '/provider/dashboard' : '/patient/dashboard', {
        replace: true,
      });
    } catch (error) {
      logError('Registration page submission failed', error);
      setSubmissionError(error.message || 'Something went wrong. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="min-h-screen">
      <Navbar title="Create your healthcare portal access" isPublic />
      <main className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:px-8">
        <section className="panel-card p-8 lg:p-10">
          <div className="mb-8">
            <h1 className="text-3xl font-semibold text-slate-900">Register</h1>
            <p className="mt-3 text-sm leading-7 text-slate-600">
              This frontend-only form demonstrates how patient and provider accounts will
              register before the Node.js backend starts persisting records in MongoDB.
            </p>
          </div>

          <ErrorAlert title="Registration Failed" message={submissionError} />

          <form onSubmit={handleSubmit} className="mt-6 grid gap-5">
            <div>
              <label htmlFor="name" className="mb-2 block text-sm font-medium text-slate-700">
                Name
              </label>
              <input
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="form-input"
                placeholder="Enter your full name"
              />
              {validationErrors.name ? (
                <p className="mt-2 text-sm text-rose-600">{validationErrors.name}</p>
              ) : null}
            </div>

            <div>
              <label htmlFor="email" className="mb-2 block text-sm font-medium text-slate-700">
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                className="form-input"
                placeholder="Enter your email"
              />
              {validationErrors.email ? (
                <p className="mt-2 text-sm text-rose-600">{validationErrors.email}</p>
              ) : null}
            </div>

            <div>
              <label
                htmlFor="password"
                className="mb-2 block text-sm font-medium text-slate-700"
              >
                Password
              </label>
              <input
                id="password"
                name="password"
                type="password"
                value={formData.password}
                onChange={handleChange}
                className="form-input"
                placeholder="Create a password"
              />
              {validationErrors.password ? (
                <p className="mt-2 text-sm text-rose-600">{validationErrors.password}</p>
              ) : null}
            </div>

            <div>
              <label htmlFor="role" className="mb-2 block text-sm font-medium text-slate-700">
                Role
              </label>
              <select
                id="role"
                name="role"
                value={formData.role}
                onChange={handleChange}
                className="form-input"
              >
                <option value="patient">Patient</option>
                <option value="provider">Provider</option>
              </select>
            </div>

            <label className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-4">
              <input
                name="consent"
                type="checkbox"
                checked={formData.consent}
                onChange={handleChange}
                className="mt-1 h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
              />
              <span className="text-sm text-slate-600">
                I consent to healthcare data usage for wellness tracking and preventive care
                reminders within this portal.
              </span>
            </label>
            {validationErrors.consent ? (
              <p className="-mt-2 text-sm text-rose-600">{validationErrors.consent}</p>
            ) : null}

            <button type="submit" disabled={isSubmitting} className="button-primary">
              {isSubmitting ? 'Creating account...' : 'Create Account'}
            </button>
          </form>

          <p className="mt-6 text-sm text-slate-500">
            Already have an account?{' '}
            <Link to="/login" className="font-semibold text-blue-600 hover:text-blue-700">
              Login here
            </Link>
          </p>
        </section>
      </main>
    </div>
  );
}

export default Register;
