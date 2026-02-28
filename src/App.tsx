import { FormEvent, useState } from "react";

type View = "login" | "signup" | "forgot";

export function App() {
  const [view, setView] = useState<View>("login");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [signupSuccess, setSignupSuccess] = useState(false);

  const handleLoginSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 3000);
  };

  const handleSignupSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSignupSuccess(true);
    setTimeout(() => {
      setSignupSuccess(false);
      setView("login");
    }, 2000);
  };

  const handleForgotSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
  };

  return (
    <main className="relative min-h-screen overflow-hidden px-6 py-10 text-slate-100 md:px-10">
      <div className="pointer-events-none absolute -left-20 top-12 h-56 w-56 rounded-full bg-[var(--accent-cyan)]/20 blur-3xl float-slow" />
      <div className="pointer-events-none absolute -bottom-10 right-0 h-72 w-72 rounded-full bg-[var(--accent-sun)]/20 blur-3xl float-slow" />

      <div className="mx-auto grid min-h-[calc(100vh-5rem)] w-full max-w-6xl items-center gap-8 lg:grid-cols-[1.05fr_0.95fr]">
        <section className="fade-up max-w-xl space-y-6">
          <svg width="60" height="60" viewBox="0 0 200 200" className="cursor-pointer opacity-90 group">
            {/* Outer Full Navy Circle */}
            <circle
              cx="100"
              cy="100"
              r="80"
              fill="none"
              stroke="#0B2C4D"
              strokeWidth="14"
            />
            {/* Inner Group (Will Rotate) */}
            <g 
              className="transition-transform duration-1000 ease-in-out group-hover:rotate-[360deg]"
              style={{ transformOrigin: "100px 100px" }}
            >
              {/* Orange Segment */}
              <circle
                cx="100"
                cy="100"
                r="55"
                fill="none"
                stroke="#FF6A00"
                strokeWidth="10"
                strokeLinecap="round"
                strokeDasharray="200 200"
                transform="rotate(-40 100 100)"
              />
              {/* Gray Segment */}
              <circle
                cx="100"
                cy="100"
                r="55"
                fill="none"
                stroke="#555555"
                strokeWidth="10"
                strokeLinecap="round"
                strokeDasharray="140 260"
                transform="rotate(60 100 100)"
              />
            </g>
          </svg>
          <h1 className="font-display text-4xl font-semibold leading-tight sm:text-5xl lg:text-6xl">
            {view === "login" && (
              <>
                Welcome back to your
                <span className="block text-[var(--accent-sun)]">creative workspace.</span>
              </>
            )}
            {view === "signup" && (
              <>
                Join our community of
                <span className="block text-[var(--accent-sun)]">creators today.</span>
              </>
            )}
            {view === "forgot" && (
              <>
                Let&apos;s get you back
                <span className="block text-[var(--accent-sun)]">to your account.</span>
              </>
            )}
          </h1>
          <p className="max-w-lg text-base text-slate-200/85 sm:text-lg">
            {view === "login" && "Access projects, manage teams, and keep momentum high from one streamlined dashboard."}
            {view === "signup" && "Create your account to unlock powerful collaboration tools and start building amazing projects."}
            {view === "forgot" && "Enter your email address and we'll send you instructions to reset your password."}
          </p>
          <div className="flex flex-wrap gap-3 text-sm text-slate-200/90">
            {[
              "Bank-level encryption",
              "Real-time collaboration",
              "2-step verification ready",
            ].map((item) => (
              <span key={item} className="rounded-full border border-cyan-100/25 bg-white/5 px-4 py-2 backdrop-blur-sm">
                {item}
              </span>
            ))}
          </div>
        </section>

        <section className="fade-up-delay rounded-3xl border border-white/15 bg-[var(--paper)] p-6 text-slate-900 shadow-2xl shadow-black/30 backdrop-blur-xl sm:p-8">
          {/* Login Form */}
          {view === "login" && (
            <>
              <div className="mb-6 space-y-2">
                <h2 className="font-display text-3xl font-semibold tracking-tight">Sign in</h2>
                <p className="text-sm text-slate-600">Use your company email to continue.</p>
              </div>

              <form className="space-y-4" onSubmit={handleLoginSubmit}>
                <label className="block space-y-2 text-sm font-medium text-slate-700">
                  Email address
                  <input
                    type="email"
                    required
                    className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-900 outline-none ring-0 transition focus:border-cyan-500 focus:shadow-[0_0_0_3px_rgba(61,214,208,0.2)]"
                  />
                </label>

                <label className="block space-y-2 text-sm font-medium text-slate-700">
                  Password
                  <div className="relative">
                    <input
                      type={showPassword ? "text" : "password"}
                      required
                      className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 pr-20 text-slate-900 outline-none ring-0 transition focus:border-cyan-500 focus:shadow-[0_0_0_3px_rgba(61,214,208,0.2)]"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((visible) => !visible)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-semibold uppercase tracking-wide text-slate-500 transition hover:text-slate-800"
                    >
                      {showPassword ? "Hide" : "Show"}
                    </button>
                  </div>
                </label>

                <div className="flex items-center justify-between text-sm">
                  <label className="flex items-center gap-2 text-slate-600">
                    <input type="checkbox" className="h-4 w-4 rounded border-slate-300 text-cyan-600 focus:ring-cyan-500" />
                    Remember me
                  </label>
                  <button
                    type="button"
                    onClick={() => setView("forgot")}
                    className="font-medium text-cyan-700 transition hover:text-cyan-900"
                  >
                    Forgot password?
                  </button>
                </div>

                <button
                  type="submit"
                  className="w-full rounded-xl bg-gradient-to-r from-[#16324f] to-[#1f6f8b] px-4 py-3 font-semibold text-white shadow-lg shadow-cyan-900/30 transition hover:-translate-y-0.5 hover:brightness-110"
                >
                  Secure login
                </button>
              </form>

              <p className="mt-4 text-center text-sm text-slate-600">
                New here?{" "}
                <button
                  type="button"
                  onClick={() => setView("signup")}
                  className="font-semibold text-[#1f6f8b] hover:text-[#16324f]"
                >
                  Create an account
                </button>
              </p>

              {isSubmitted && (
                <p className="mt-5 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
                  Signed in successfully. Redirecting to dashboard...
                </p>
              )}
            </>
          )}

          {/* Signup Form */}
          {view === "signup" && (
            <>
              <div className="mb-6 space-y-2">
                <button
                  onClick={() => setView("login")}
                  className="mb-2 text-sm font-medium text-cyan-700 transition hover:text-cyan-900"
                >
                  ← Back to login
                </button>
                <h2 className="font-display text-3xl font-semibold tracking-tight">Create account</h2>
                <p className="text-sm text-slate-600">Fill in your details to get started.</p>
              </div>

              <form className="space-y-4" onSubmit={handleSignupSubmit}>
                <div className="grid grid-cols-2 gap-4">
                  <label className="block space-y-2 text-sm font-medium text-slate-700">
                    First name
                    <input
                      type="text"
                      required
                      className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-900 outline-none ring-0 transition focus:border-cyan-500 focus:shadow-[0_0_0_3px_rgba(61,214,208,0.2)]"
                    />
                  </label>
                  <label className="block space-y-2 text-sm font-medium text-slate-700">
                    Last name
                    <input
                      type="text"
                      required
                      className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-900 outline-none ring-0 transition focus:border-cyan-500 focus:shadow-[0_0_0_3px_rgba(61,214,208,0.2)]"
                    />
                  </label>
                </div>

                <label className="block space-y-2 text-sm font-medium text-slate-700">
                  Email address
                  <input
                    type="email"
                    required
                    className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-900 outline-none ring-0 transition focus:border-cyan-500 focus:shadow-[0_0_0_3px_rgba(61,214,208,0.2)]"
                  />
                </label>

                <label className="block space-y-2 text-sm font-medium text-slate-700">
                  Password
                  <div className="relative">
                    <input
                      type={showPassword ? "text" : "password"}
                      required
                      className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 pr-20 text-slate-900 outline-none ring-0 transition focus:border-cyan-500 focus:shadow-[0_0_0_3px_rgba(61,214,208,0.2)]"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((visible) => !visible)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-semibold uppercase tracking-wide text-slate-500 transition hover:text-slate-800"
                    >
                      {showPassword ? "Hide" : "Show"}
                    </button>
                  </div>
                </label>

                <label className="block space-y-2 text-sm font-medium text-slate-700">
                  Confirm password
                  <div className="relative">
                    <input
                      type={showConfirmPassword ? "text" : "password"}
                      required
                      className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 pr-20 text-slate-900 outline-none ring-0 transition focus:border-cyan-500 focus:shadow-[0_0_0_3px_rgba(61,214,208,0.2)]"
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword((visible) => !visible)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-semibold uppercase tracking-wide text-slate-500 transition hover:text-slate-800"
                    >
                      {showConfirmPassword ? "Hide" : "Show"}
                    </button>
                  </div>
                </label>

                <label className="flex items-start gap-2 text-sm text-slate-600">
                  <input
                    type="checkbox"
                    required
                    className="mt-1 h-4 w-4 rounded border-slate-300 text-cyan-600 focus:ring-cyan-500"
                  />
                  <span>
                    I agree to the{" "}
                    <a href="#" className="font-medium text-cyan-700 hover:text-cyan-900">
                      Terms of Service
                    </a>{" "}
                    and{" "}
                    <a href="#" className="font-medium text-cyan-700 hover:text-cyan-900">
                      Privacy Policy
                    </a>
                  </span>
                </label>

                <button
                  type="submit"
                  className="w-full rounded-xl bg-gradient-to-r from-[#16324f] to-[#1f6f8b] px-4 py-3 font-semibold text-white shadow-lg shadow-cyan-900/30 transition hover:-translate-y-0.5 hover:brightness-110"
                >
                  Create account
                </button>
              </form>

              <p className="mt-4 text-center text-sm text-slate-600">
                Already have an account?{" "}
                <button
                  type="button"
                  onClick={() => setView("login")}
                  className="font-semibold text-[#1f6f8b] hover:text-[#16324f]"
                >
                  Sign in
                </button>
              </p>

              {signupSuccess && (
                <p className="mt-5 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
                  Account created successfully! Redirecting to login...
                </p>
              )}
            </>
          )}

          {/* Forgot Password Form */}
          {view === "forgot" && (
            <>
              <div className="mb-6 space-y-2">
                <button
                  onClick={() => setView("login")}
                  className="mb-2 text-sm font-medium text-cyan-700 transition hover:text-cyan-900"
                >
                  ← Back to login
                </button>
                <h2 className="font-display text-3xl font-semibold tracking-tight">Reset password</h2>
                <p className="text-sm text-slate-600">Enter your email to receive reset instructions.</p>
              </div>

              <form className="space-y-4" onSubmit={handleForgotSubmit}>
                <label className="block space-y-2 text-sm font-medium text-slate-700">
                  Email address
                  <input
                    type="email"
                    required
                    className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-900 outline-none ring-0 transition focus:border-cyan-500 focus:shadow-[0_0_0_3px_rgba(61,214,208,0.2)]"
                  />
                </label>

                <button
                  type="submit"
                  className="w-full rounded-xl bg-gradient-to-r from-[#16324f] to-[#1f6f8b] px-4 py-3 font-semibold text-white shadow-lg shadow-cyan-900/30 transition hover:-translate-y-0.5 hover:brightness-110"
                >
                  Send reset link
                </button>
              </form>

              <p className="mt-4 text-center text-sm text-slate-600">
                Remember your password?{" "}
                <button
                  type="button"
                  onClick={() => setView("login")}
                  className="font-semibold text-[#1f6f8b] hover:text-[#16324f]"
                >
                  Sign in
                </button>
              </p>
            </>
          )}
        </section>
      </div>
    </main>
  );
}
