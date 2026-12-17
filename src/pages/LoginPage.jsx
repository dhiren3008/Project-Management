import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Navigate, useNavigate } from "react-router-dom";
import {
  CheckCircle2,
  Eye,
  EyeOff,
  Loader2,
  Lock,
  Mail,
  ShieldCheck,
  User,
} from "lucide-react";
import { clearAuthError, loginUser } from "../redux/actions/authActions";
import { useToast } from "../utils/useToast";
import { FIELD_LIMITS, validateLogin } from "../utils/validators";
import loginShowcaseImg from "../assets/login-showcase.jpg";

// Keep both login roles in one config list so the UI stays DRY and easy to extend
const ROLE_OPTIONS = [
  {
    id: "admin",
    label: "Admin",
    submitLabel: "Sign in as Admin",
    subtitle: "Manage projects, tasks, and team members",
    demoTitle: "Demo admin account",
    icon: ShieldCheck,
    demoEmail: "admin@example.com",
    demoPassword: "password123",
  },
  {
    id: "member",
    label: "Member",
    submitLabel: "Sign in as Member",
    subtitle: "View workspace projects and assigned tasks",
    demoTitle: "Demo member account",
    icon: User,
    demoEmail: "aarav@example.com",
    demoPassword: "password123",
  },
];

const LoginPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { addToast } = useToast();

  const { isAuthenticated, loading, error } = useSelector((state) => state.auth);

  const [selectedRole, setSelectedRole] = useState("admin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [isRedirecting, setIsRedirecting] = useState(false);

  // Navigate smoothly after showing the authenticated confirmation state
  useEffect(() => {
    if (!isRedirecting) return;
    const timer = setTimeout(() => {
      navigate("/", { replace: true });
    }, 550);
    return () => clearTimeout(timer);
  }, [isRedirecting, navigate]);

  // If the user is already logged in (and not mid-transition), send them to the dashboard
  if (isAuthenticated && !isRedirecting) {
    return <Navigate to="/" replace />;
  }

  const activeRole = ROLE_OPTIONS.find((role) => role.id === selectedRole);

  const handleRoleChange = (roleId) => {
    setSelectedRole(roleId);
    setEmailError("");
    setPasswordError("");
    if (error) {
      dispatch(clearAuthError());
    }
  };

  const handleFillDemo = () => {
    setEmail(activeRole.demoEmail);
    setPassword(activeRole.demoPassword);
    setEmailError("");
    setPasswordError("");
    if (error) {
      dispatch(clearAuthError());
    }
  };

  const handleEmailBlur = () => {
    const fieldErrors = validateLogin({ email, password });
    setEmailError(fieldErrors.email || "");
  };

  const handlePasswordBlur = () => {
    const fieldErrors = validateLogin({ email, password });
    setPasswordError(fieldErrors.password || "");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setEmailError("");
    setPasswordError("");

    const validationErrors = validateLogin({ email, password });
    if (Object.keys(validationErrors).length > 0) {
      setEmailError(validationErrors.email || "");
      setPasswordError(validationErrors.password || "");
      return;
    }

    const success = await dispatch(
      loginUser({
        email: email.trim(),
        password,
        role: selectedRole,
      })
    );

    if (success) {
      setIsRedirecting(true);
      addToast({
        type: "success",
        title: "Welcome back!",
        message: `Signed in as ${selectedRole === "admin" ? "Admin" : "Member"}.`,
      });
    }
  };

  const isBusy = loading || isRedirecting;

  return (
    <main
      className={`min-h-screen lg:h-screen lg:overflow-hidden bg-[#FAF9F7] text-[#1A1C1B] grid grid-cols-1 lg:grid-cols-12 antialiased transition-opacity duration-300 ${
        isRedirecting ? "opacity-90" : "opacity-100"
      }`}
    >
      {/* Left Column: Sign-In Form */}
      <section className="lg:col-span-6 xl:col-span-5 flex flex-col justify-center px-6 py-4 sm:px-10 lg:py-6">
        <div className="w-full max-w-md mx-auto">
          <article className="p-6 sm:p-7 rounded-2xl bg-white border border-[#C5C5D3]/80 shadow-sm flex flex-col gap-4">
            {/* Form Header */}
            <header className="flex flex-col gap-1 text-center">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#904D00]">
                Project Management
              </span>
              <h1 className="text-2xl sm:text-[26px] leading-tight font-semibold tracking-tight text-[#1A1C1B]">
                Sign in to your workspace
              </h1>
              <p className="text-sm text-[#444651]">{activeRole.subtitle}</p>
            </header>

            {/* Role Switcher */}
            <div
              role="tablist"
              aria-label="Account role"
              className="grid grid-cols-2 gap-1 p-1 rounded-[10px] bg-[#EFEEEC] border border-[#C5C5D3]/60"
            >
              {ROLE_OPTIONS.map((role) => {
                const Icon = role.icon;
                const isActive = selectedRole === role.id;

                return (
                  <button
                    key={role.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => handleRoleChange(role.id)}
                    className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-lg text-sm font-semibold transition-colors cursor-pointer ${
                      isActive
                        ? "bg-[#00236F] text-white"
                        : "text-[#444651] hover:text-[#1A1C1B]"
                    }`}
                  >
                    <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                    <span>{role.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Server / Auth Error Alert */}
            {error && (
              <div
                role="alert"
                className="rounded-[10px] bg-[#FFDAD6] border border-[#BA1A1A]/25 px-3.5 py-2.5 text-xs font-semibold text-[#93000A]"
              >
                {error}
              </div>
            )}

            {/* Login Form */}
            <form onSubmit={handleSubmit} className="flex flex-col gap-3.5" noValidate>
              {/* Email Field */}
              <div className="flex flex-col gap-1 w-full">
                <label
                  htmlFor="email-input"
                  className="text-xs font-semibold text-[#1A1C1B]"
                >
                  Email Address
                </label>
                <div className="relative flex items-center">
                  <Mail
                    className="h-4.5 w-4.5 text-[#444651] absolute left-3.5 pointer-events-none"
                    aria-hidden="true"
                  />
                  <input
                    id="email-input"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (emailError) setEmailError("");
                    }}
                    onBlur={handleEmailBlur}
                    maxLength={FIELD_LIMITS.EMAIL_MAX}
                    placeholder={activeRole.demoEmail}
                    inputMode="email"
                    autoComplete="email"
                    aria-invalid={Boolean(emailError)}
                    className={`w-full pl-10 pr-3.5 py-2.5 rounded-[10px] bg-white border text-sm text-[#1A1C1B] placeholder:text-[#444651]/60 focus:border-[#00236F] focus:ring-2 focus:ring-[#00236F]/15 focus:outline-none transition-colors ${
                      emailError ? "border-[#BA1A1A]" : "border-[#C5C5D3]"
                    }`}
                  />
                </div>
                {emailError && (
                  <span role="alert" className="text-xs font-semibold text-[#BA1A1A]">
                    {emailError}
                  </span>
                )}
              </div>

              {/* Password Field */}
              <div className="flex flex-col gap-1 w-full">
                <label
                  htmlFor="password-input"
                  className="text-xs font-semibold text-[#1A1C1B]"
                >
                  Password
                </label>
                <div className="relative flex items-center">
                  <Lock
                    className="h-4.5 w-4.5 text-[#444651] absolute left-3.5 pointer-events-none"
                    aria-hidden="true"
                  />
                  <input
                    id="password-input"
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      if (passwordError) setPasswordError("");
                    }}
                    onBlur={handlePasswordBlur}
                    maxLength={FIELD_LIMITS.PASSWORD_MAX}
                    placeholder="Enter your password"
                    autoComplete="current-password"
                    aria-invalid={Boolean(passwordError)}
                    className={`w-full pl-10 pr-11 py-2.5 rounded-[10px] bg-white border text-sm text-[#1A1C1B] placeholder:text-[#444651]/60 focus:border-[#00236F] focus:ring-2 focus:ring-[#00236F]/15 focus:outline-none transition-colors ${
                      passwordError ? "border-[#BA1A1A]" : "border-[#C5C5D3]"
                    }`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    className="absolute right-1.5 inline-flex items-center justify-center w-8 h-8 rounded-lg text-[#444651] hover:bg-[#EFEEEC] hover:text-[#1A1C1B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00236F] transition-colors cursor-pointer"
                  >
                    {showPassword ? (
                      <EyeOff className="h-4.5 w-4.5" />
                    ) : (
                      <Eye className="h-4.5 w-4.5" />
                    )}
                  </button>
                </div>
                {passwordError && (
                  <span role="alert" className="text-xs font-semibold text-[#BA1A1A]">
                    {passwordError}
                  </span>
                )}
              </div>

              {/* Primary Submit CTA */}
              <button
                type="submit"
                disabled={isBusy}
                className="mt-1 w-full inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-[10px] bg-[#00236F] text-white text-sm font-semibold hover:bg-[#1E3A8A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00236F] focus-visible:ring-offset-2 active:scale-[0.99] disabled:opacity-75 disabled:cursor-not-allowed transition-colors cursor-pointer"
              >
                {isBusy && (
                  <Loader2 className="h-4.5 w-4.5 animate-spin" aria-hidden="true" />
                )}
                <span>
                  {isRedirecting
                    ? "Opening workspace..."
                    : loading
                      ? "Signing in..."
                      : activeRole.submitLabel}
                </span>
              </button>
            </form>

            {/* Smooth Authenticated Banner */}
            {isRedirecting && (
              <div
                role="status"
                aria-live="polite"
                className="p-3 rounded-[10px] bg-[#FFEDE3] border border-[#904D00]/25 flex items-center gap-2.5 text-sm text-[#6E3900]"
              >
                <CheckCircle2 className="h-4.5 w-4.5 text-[#904D00] shrink-0" aria-hidden="true" />
                <span>Authenticated — launching workspace...</span>
              </div>
            )}

            {/* Demo Account Footer Card */}
            <article className="p-3 rounded-[10px] bg-[#F4F3F1] border border-[#C5C5D3]/70 flex items-center justify-between gap-3">
              <div className="flex flex-col gap-0.5 min-w-0">
                <span className="text-xs font-semibold text-[#1A1C1B]">
                  {activeRole.demoTitle}
                </span>
                <span className="font-mono text-xs text-[#444651] truncate">
                  {activeRole.demoEmail} / {activeRole.demoPassword}
                </span>
              </div>
              <button
                type="button"
                onClick={handleFillDemo}
                className="shrink-0 inline-flex items-center justify-center px-3 py-1.5 rounded-lg bg-[#EFEEEC] text-xs font-semibold text-[#1A1C1B] border border-[#C5C5D3] hover:bg-[#E9E8E6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00236F] transition-colors cursor-pointer"
              >
                Fill Demo
              </button>
            </article>
          </article>
        </div>
      </section>

      {/* Right Column: Architectural Visual Showcase */}
      <aside className="hidden lg:flex lg:col-span-6 xl:col-span-7 p-4 lg:p-5 h-full min-h-0">
        <div className="relative w-full h-full rounded-2xl overflow-hidden border border-[#C5C5D3]/60 bg-[#F4F3F1]">
          <img
            src={loginShowcaseImg}
            alt="Architectural illustration of a collaborative project management workspace with sprint boards and milestone timelines"
            className="w-full h-full object-cover"
          />
          {/* Scrim for bottom text contrast */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#1A1C1B]/85 via-[#1A1C1B]/20 to-transparent pointer-events-none" />

          {/* Floating Workspace Headline */}
          <div className="absolute bottom-8 left-8 right-8">
            <h2 className="max-w-md text-[22px] leading-7 font-semibold tracking-tight text-white">
              Keep every sprint, milestone, and review in one calm space.
            </h2>
          </div>
        </div>
      </aside>
    </main>
  );
};

export default LoginPage;
