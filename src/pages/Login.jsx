import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import ErrorAlert from '../components/ErrorAlert';
import { useAuth } from '../context/AuthContext';
import { logError, logInfo } from '../utils/logger';

const DEMO_CREDENTIALS = {
  patient: { email: 'patient@wellness.test', password: 'patient123' },
  provider: { email: 'provider@wellness.test', password: 'provider123' },
};

function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth();

  // formData stores the live values entered in the login form fields.
  const [formData, setFormData] = useState({
    email: 'patient@wellness.test',
    password: 'patient123',
  });
  // validationErrors maps field names to inline validation messages.
  const [validationErrors, setValidationErrors] = useState({});
  // submissionError shows API or authentication failures above the form.
  const [submissionError, setSubmissionError] = useState('');
  // isSubmitting prevents duplicate login requests while auth is pending.
  const [isSubmitting, setIsSubmitting] = useState(false);

  // handleChange updates the corresponding input and clears stale errors.
  function handleChange(event) {
    const { name, value } = event.target;
    setFormData((previousState) => ({ ...previousState, [name]: value }));
    setValidationErrors((previousErrors) => ({ ...previousErrors, [name]: '' }));
    setSubmissionError('');
  }

  // validateForm ensures the user enters a valid email and password before the
  // frontend sends credentials to the mocked login API.
  function validateForm() {
    const nextErrors = {};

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

    setValidationErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  // handleSubmit calls the AuthContext login helper, which stores the JWT token
  // in localStorage and later will work with real backend-issued tokens.
  async function handleSubmit(event) {
    event.preventDefault();
    logInfo('Login form submission started', formData.email);
    console.log('Submitting login form...');

    if (!validateForm()) {
      return;
    }

    try {
      setIsSubmitting(true);
      setSubmissionError('');
      const authenticatedUser = await login(formData);
      const redirectPath =
        location.state?.from?.pathname ||
        (authenticatedUser.role === 'provider' ? '/provider/dashboard' : '/patient/dashboard');
      navigate(redirectPath, { replace: true });
    } catch (error) {
      logError('Login page submission failed', error);
      setSubmissionError(error.message || 'Something went wrong. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  }

  // loadDemoCredentials makes it easy to review both patient and provider flows.
  function loadDemoCredentials(role) {
    setFormData(DEMO_CREDENTIALS[role]);
    setValidationErrors({});
    setSubmissionError('');
  }

  return (
    <div className="min-h-screen">
      <Navbar title="Secure access to wellness tracking" isPublic />
      <main className="mx-auto grid min-h-[calc(100vh-81px)] max-w-7xl gap-8 px-4 py-10 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:px-8">
        <section className="panel-card flex flex-col justify-between p-8 lg:p-10">
          <div>
            <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.22em] text-blue-600">
              Preventive Care
            </span>
            <h1 className="mt-6 text-4xl font-semibold leading-tight text-slate-900">
              Stay ahead of care with one clear wellness dashboard.
            </h1>
            <p className="mt-5 max-w-xl text-base leading-8 text-slate-600">
              Monitor daily health goals, preventive reminders, and provider insights in a
              clean frontend designed for future Node.js and MongoDB integration.
            </p>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            <button
              type="button"
              onClick={() => loadDemoCredentials('patient')}
              className="rounded-3xl border border-blue-100 bg-blue-50 p-5 text-left transition hover:border-blue-200"
            >
              <p className="text-sm font-semibold text-blue-700">Patient Demo</p>
              <p className="mt-2 text-sm text-slate-600">Use prefilled patient credentials.</p>
            </button>
            <button
              type="button"
              onClick={() => loadDemoCredentials('provider')}
              className="rounded-3xl border border-green-100 bg-green-50 p-5 text-left transition hover:border-green-200"
            >
              <p className="text-sm font-semibold text-green-700">Provider Demo</p>
              <p className="mt-2 text-sm text-slate-600">Switch instantly to provider access.</p>
            </button>
          </div>
        </section>

        <section className="panel-card p-8 lg:p-10">
          <div className="mb-8">
            <h2 className="text-2xl font-semibold text-slate-900">Login</h2>
            <p className="mt-2 text-sm text-slate-500">
              Authentication currently uses mock JWT tokens stored in localStorage.
            </p>
          </div>

          <ErrorAlert title="Login Failed" message={submissionError} />

          <form onSubmit={handleSubmit} className="mt-6 space-y-5">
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
                placeholder="Enter your password"
              />
              {validationErrors.password ? (
                <p className="mt-2 text-sm text-rose-600">{validationErrors.password}</p>
              ) : null}
            </div>

            <button type="submit" disabled={isSubmitting} className="button-primary w-full">
              {isSubmitting ? 'Signing in...' : 'Login'}
            </button>
          </form>

          <p className="mt-6 text-sm text-slate-500">
            Need a new account?{' '}
            <Link to="/register" className="font-semibold text-blue-600 hover:text-blue-700">
              Register here
            </Link>
          </p>
        </section>
      </main>
    </div>
  );
}

export default Login;
