import Navbar from '../components/Navbar';
import { publicHealthSections } from '../data/mockData';
import { useAuth } from '../context/AuthContext';

function PublicHealthInfo() {
  const { currentUser } = useAuth();

  return (
    <div className="min-h-screen">
      <Navbar title="Public health guidance" isPublic={!currentUser} />
      <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <section className="panel-card p-6 lg:p-8">
          <span className="rounded-full bg-green-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.22em] text-green-700">
            Public Health
          </span>
          <h1 className="mt-5 text-4xl font-semibold text-slate-900">
            Everyday guidance for preventive wellbeing
          </h1>
          <p className="mt-4 max-w-3xl text-sm leading-8 text-slate-600">
            This page is static by design so it can remain public even before authenticated
            backend content and CMS-driven updates are implemented.
          </p>
        </section>

        <section className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {publicHealthSections.map((section) => (
            <article key={section.id} className="panel-card p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-blue-600">
                Health Advisory
              </p>
              <h2 className="mt-4 text-2xl font-semibold text-slate-900">{section.title}</h2>
              <p className="mt-4 text-sm leading-7 text-slate-600">{section.description}</p>
            </article>
          ))}
        </section>
      </main>
    </div>
  );
}

export default PublicHealthInfo;
