// WinnerSections — presentation-only additions to the landing page:
// a two-sided gallery (student + senior screens), counted results with
// method, a short how-it-is-built, and named honest limits.
// No app logic lives here; every number is counted from the app itself
// (see the method line in the Results section).

const plates = [
  {
    src: "/walk/01-student-desk.jpg",
    alt: "The student resources desk in VidyaSathi",
    role: "THE STUDENT'S SIDE",
    caption:
      "One desk with six shelves: previous-year questions, toppers' notes, resume tools, mentorship, projects and a Q&A forum.",
  },
  {
    src: "/walk/02-senior-desk.jpg",
    alt: "The senior dashboard in VidyaSathi",
    role: "THE SENIOR'S SIDE",
    caption:
      "A working desk, not a profile page: upload resources, create polls, post updates, start mentoring.",
  },
  {
    src: "/walk/03-join.jpg",
    alt: "The VidyaSathi sign-up form with its role picker",
    role: "ONE DOOR, THREE ROLES",
    caption:
      "You join as a student, a senior or an admin — the role picked on this form is the desk the app routes you to.",
  },
  {
    src: "/walk/04-dsa-course.jpg",
    alt: "The DSA course page in VidyaSathi",
    role: "FROM THE DESK, A COURSE",
    caption:
      "A course page a student opens from that desk — DSA notes as PDFs and tutorials as video, chosen from one screen.",
  },
];

const results = [
  {
    number: "15",
    text: "routes in one app — home, community, two course pages, three role desks, profile, legal pages and a 404.",
  },
  {
    number: "3",
    text: "role desks — a student, a senior and an admin each land on a different desk after login.",
  },
  {
    number: "6 + 4",
    text: "six shelves on the student's desk and four jobs on the senior's — every one a card you can open.",
  },
  {
    number: "2 × 2",
    text: "two course pages (DSA, Web Dev Basics), each pulling two collections — PDF notes and video tutorials — from the database.",
  },
  {
    number: "6",
    text: "topics Veronica will talk through — wellness, study help, goals, personal support, self-care and productivity.",
  },
  {
    number: "3 · 2 · 1",
    text: "the community board's own counters: 3 posts, 2 discussions, 1 appreciation. Small, and printed as-is.",
  },
];

const built = [
  "One React app (Vite + React Router, Tailwind) — the same dark theme and gold accent on all fifteen routes.",
  "The constellation is Three.js r160 loaded from a CDN: a gold star, six orbiting skill nodes on ring paths and eight floating books — procedural geometry, no model files, spun by dragging.",
  "Accounts and the library live on Supabase: email sign-up stores the role picked on the form, and the course pages query two tables — pdf_resources and video_resources — for their material.",
  "Veronica is a Supabase edge function calling Gemini; her chat window sits on every page.",
  "The 3D hero is the newest part — it landed in the current build (25 Nov 2026). Before it, the first screen was text and two buttons.",
];

const limits = [
  "The library's database did not answer today. Notes and videos are served from a Supabase project that did not respond to any check run on 30 Nov 2026 — so the course pages' two buttons can sit on \u201cLoading\u2026\u201d while they wait, and the true size of the library cannot be counted. The screens are real; two shelves behind them could not be reached today.",
  "The headline numbers are claims, not counts. 1000+ students, 500+ resources and 100+ success stories were written by the project, not measured. What could be counted is counted above, with its method.",
  "Mentorship here is a door, not a matching system. There is no mentor directory and no matching algorithm — a senior is someone who joined as one, and the senior desk's four buttons are the whole of the toolset today.",
  "Veronica is not a counsellor. She is a hosted AI model answering on six set topics; the wellness topics are peer support, not medical or professional advice.",
  "The constellation is a symbol, not your data. The star and its nodes are drawn in code to picture a senior at the centre — no real mentors, skills or students are plotted in it.",
  "No automated tests ship with this app. Everything verified on this page was verified by driving the production build and reading the code — there is no test suite to quote.",
];

export default function WinnerSections() {
  return (
    <>
      {/* Both sides of the desk — gallery */}
      <section id="walk" className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">Both Sides of the Desk</h2>
            <p className="text-xl text-gray-400">
              VidyaSathi is two tools wearing one name — a student's shelf and a senior's desk. Both, as they look.
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {plates.map((plate) => (
              <figure
                key={plate.src}
                className="bg-[#1e1e2f] p-6 rounded-xl border border-[#333]"
              >
                <img
                  src={plate.src}
                  alt={plate.alt}
                  loading="lazy"
                  className="w-full rounded-lg border border-[#333]"
                />
                <figcaption className="mt-4 leading-relaxed">
                  <span className="block text-[#FFD600] font-bold text-sm mb-1">{plate.role}</span>
                  <span className="text-gray-300">{plate.caption}</span>
                </figcaption>
              </figure>
            ))}
          </div>
          <p className="text-gray-500 text-sm text-center mt-8 leading-relaxed">
            Screens captured 30 Nov 2026 from the production build. The two desks sit behind
            logins; they were opened with a demo session on the same build the live site
            serves — no real account was used.
          </p>
        </div>
      </section>

      {/* Counted, not claimed — results */}
      <section id="results" className="py-20 px-4 bg-[#0a0a0a]">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">Counted, Not Claimed</h2>
            <p className="text-xl text-gray-400">
              What could be checked on this page, counted from the app itself on 30 Nov 2026.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {results.map((row) => (
              <div key={row.number} className="bg-[#1e1e2f] p-6 rounded-xl border border-[#333]">
                <div className="text-4xl font-bold text-[#FFD600] mb-3">{row.number}</div>
                <p className="text-gray-300 leading-relaxed">{row.text}</p>
              </div>
            ))}
          </div>
          <p className="text-gray-400 leading-relaxed max-w-4xl mx-auto mt-10">
            <span className="text-white font-semibold">Method:</span> counted from the app's own
            code and screens — the routes in App.tsx, the two dashboards, the course pages, the
            community board — and checked by driving the production build on 30 Nov 2026. The
            banner numbers higher up this page are the project's own words, not measurements;
            they are not repeated here, because the database that could prove them did not
            answer today (see Honest limits).
          </p>
        </div>
      </section>

      {/* How it is built */}
      <section id="built" className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-white mb-4">How It Is Built</h2>
          </div>
          <ul className="space-y-4">
            {built.map((line) => (
              <li key={line.slice(0, 24)} className="flex items-start">
                <span className="text-[#FFD600] font-bold mr-3 mt-1">—</span>
                <span className="text-gray-300 leading-relaxed">{line}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Honest limits */}
      <section id="limits" className="py-20 px-4 bg-[#0a0a0a]">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-white mb-4">Honest Limits</h2>
            <p className="text-xl text-gray-400">What this app does not do, said plainly.</p>
          </div>
          <ul className="space-y-4">
            {limits.map((line) => (
              <li key={line.slice(0, 24)} className="flex items-start">
                <span className="text-[#FFD600] font-bold mr-3 mt-1">—</span>
                <span className="text-gray-300 leading-relaxed">{line}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
