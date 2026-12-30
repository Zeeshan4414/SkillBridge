import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AnimatePresence, motion as Motion } from "motion/react";
import {
  AcademicCapIcon,
  CheckCircleIcon,
  EnvelopeIcon,
  ExclamationCircleIcon,
  LockClosedIcon,
  UserGroupIcon,
  UserIcon,
} from "@heroicons/react/24/outline";
import instance from "../api/axios";
import { AuthFooterLink, AuthFormSheet } from "./authLayout";
import { useAuthStage } from "./auth-stage";
import Button from "../components/ui/button";
import Input from "../components/ui/input";
import { fadeUp, staggerContainer, SPRING } from "../lib/motion";

import { EMAIL_PATTERN, registerProgress } from "./bridge-progress";

const ACCOUNT_TYPES = [
  {
    value: "student",
    label: "Student",
    hint: "Learn, build projects and track goals",
    icon: AcademicCapIcon,
  },
  {
    value: "mentor",
    label: "Mentor",
    hint: "Guide students and review their work",
    icon: UserGroupIcon,
  },
];

function passwordStrength(password) {
  let score = 0;
  if (password.length >= 8) score += 1;
  if (password.length >= 12) score += 1;
  if (/[A-Z]/.test(password) && /[a-z]/.test(password)) score += 1;
  if (/\d/.test(password)) score += 1;
  if (/[^A-Za-z0-9]/.test(password)) score += 1;
  return Math.min(score, 4);
}

const STRENGTH_LABELS = ["Too weak", "Weak", "Fair", "Good", "Strong"];

const Register = () => {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  // Account type is a UI preference only for now: the server has no
  // student/mentor field yet (roles are user/admin), so the API payload
  // stays exactly name/email/password and the choice is kept locally.
  const [accountType, setAccountType] = useState("student");
  const [fieldErrors, setFieldErrors] = useState({});
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const navigate = useNavigate();
  const redirectTimer = useRef(null);
  useEffect(() => () => clearTimeout(redirectTimer.current), []);
  const strength = passwordStrength(form.password);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setFieldErrors((prev) => ({ ...prev, [e.target.name]: undefined }));
  };

  const validate = () => {
    const errors = {};
    if (!form.name.trim()) errors.name = "Name is required";
    if (!form.email.trim()) errors.email = "Email is required";
    else if (!EMAIL_PATTERN.test(form.email.trim())) errors.email = "Enter a valid email address";
    if (!form.password) errors.password = "Password is required";
    else if (form.password.length < 8) errors.password = "Use at least 8 characters";
    setFieldErrors(errors);
    return errors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errors = validate();
    if (Object.keys(errors).length > 0) {
      e.currentTarget.querySelector(`[name="${Object.keys(errors)[0]}"]`)?.focus();
      return;
    }
    if (submitting || success) return;
    setError("");
    setSubmitting(true);
    try {
      await instance.post("/auth/register", { name: form.name.trim(), email: form.email.trim(), password: form.password });
      localStorage.setItem("accountType", accountType);
      setSuccess(true);
      redirectTimer.current = setTimeout(() => navigate("/login"), 550);
    } catch (err) {
      const message = err.response?.data?.message;
      setError(
        Array.isArray(message)
          ? message.join(". ")
          : message || (err.response ? "Registration failed. Please try again." : "Network error. Check your connection and try again."),
      );
      setSubmitting(false);
    }
  };

  useAuthStage({
    headlineBefore: "Build your",
    headlineAccent: "bridge.",
    stageSubline:
      accountType === "mentor"
        ? "Guide a student from first commit to shipped project."
        : "Start your first project with a mentor in your corner.",
    progress: registerProgress(form, success),
    farLabel: accountType === "mentor" ? "Your first student" : "Your first project",
    success,
  });

  return (
    <AuthFormSheet
      title="Create your account"
      subtitle="Join SkillBridge and start building with a mentor by your side."
      footer={<AuthFooterLink text="Already have an account?" to="/login" linkText="Sign in" />}
    >
      <Motion.form
        onSubmit={handleSubmit}
        noValidate
        variants={staggerContainer}
        initial="hidden"
        animate="show"
        className="space-y-4 sm:space-y-5"
      >
        <AnimatePresence initial={false}>
          {error && (
            <Motion.div
              role="alert"
              initial={{ opacity: 0, height: 0, y: -6 }}
              animate={{ opacity: 1, height: "auto", y: 0 }}
              exit={{ opacity: 0, height: 0, y: -6 }}
              transition={{ duration: 0.25 }}
              className="overflow-hidden"
            >
              <p className="flex items-start gap-2.5 rounded-field border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                <ExclamationCircleIcon aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0" />
                {error}
              </p>
            </Motion.div>
          )}
        </AnimatePresence>

        <Motion.fieldset variants={fadeUp}>
          <legend className="mb-1 text-sm font-medium text-slate-700">I am joining as a</legend>
          <p className="mb-2 text-xs text-slate-500">Saved on this device until mentor accounts launch.</p>
          <div className="grid grid-cols-2 gap-3" role="radiogroup" aria-label="Account type">
            {ACCOUNT_TYPES.map(({ value, label, hint, icon }) => {
              const RoleIcon = icon;
              const selected = accountType === value;
              return (
                <Motion.button
                  key={value}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  onClick={() => setAccountType(value)}
                  whileHover={{ scale: 1.04, y: -4 }}
                  whileTap={{ scale: 0.95 }}
                  transition={SPRING}
                  className={`relative rounded-card border-2 p-4 text-left transition-colors duration-200 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-500/30 ${
                    selected
                      ? "border-brand-600 bg-brand-50 shadow-[0_16px_40px_-14px_rgba(124,58,237,0.65)]"
                      : "border-slate-200 bg-white hover:border-brand-300"
                  }`}
                >
                  {selected && (
                    <Motion.span
                      layoutId="account-type-check"
                      transition={SPRING}
                      className="absolute right-3 top-3 text-brand-600"
                    >
                      <CheckCircleIcon aria-hidden="true" className="h-5 w-5" />
                    </Motion.span>
                  )}
                  <RoleIcon aria-hidden="true" className={`h-7 w-7 ${selected ? "text-brand-600" : "text-slate-400"}`} />
                  <span className="mt-2 block font-semibold text-slate-900">{label}</span>
                  <span className="mt-0.5 block text-xs leading-relaxed text-slate-500">{hint}</span>
                </Motion.button>
              );
            })}
          </div>
        </Motion.fieldset>

        <Motion.div variants={fadeUp}>
          <Input
            label="Full name"
            icon={UserIcon}
            type="text"
            name="name"
            placeholder="Your name"
            autoComplete="name"
            value={form.name}
            onChange={handleChange}
            error={fieldErrors.name}
          />
        </Motion.div>

        <Motion.div variants={fadeUp}>
          <Input
            label="Email"
            icon={EnvelopeIcon}
            type="email"
            name="email"
            placeholder="you@example.com"
            autoComplete="email"
            value={form.email}
            onChange={handleChange}
            error={fieldErrors.email}
          />
        </Motion.div>

        <Motion.div variants={fadeUp}>
          <Input
            label="Password"
            icon={LockClosedIcon}
            type="password"
            success={success}
            name="password"
            placeholder="At least 8 characters"
            autoComplete="new-password"
            value={form.password}
            onChange={handleChange}
            error={fieldErrors.password}
          />
          <AnimatePresence initial={false}>
            {form.password && (
              <Motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.25 }}
                className="overflow-hidden"
              >
                <div className="flex items-center gap-3 pt-2.5" aria-live="polite">
                  <div className="flex flex-1 gap-1.5" aria-hidden="true">
                    {[0, 1, 2, 3].map((i) => (
                      <Motion.span
                        key={i}
                        animate={{ scaleX: i < strength ? 1 : 0.35, opacity: i < strength ? 1 : 0.35 }}
                        transition={{ duration: 0.3, delay: i * 0.05 }}
                        className={`h-1.5 flex-1 origin-left rounded-full ${
                          strength <= 1 ? "bg-red-400" : strength === 2 ? "bg-amber-400" : "bg-emerald-500"
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-xs font-medium text-slate-500">{STRENGTH_LABELS[strength]}</span>
                </div>
              </Motion.div>
            )}
          </AnimatePresence>
        </Motion.div>

        <Motion.div variants={fadeUp}>
          <Button type="submit" loading={submitting && !success} disabled={success} showArrow={!success}>
            {success ? "Account created ✓" : submitting ? "Creating account…" : "Create account"}
          </Button>
        </Motion.div>

        <Motion.p variants={fadeUp} className="text-center text-xs leading-relaxed text-slate-500">
          Use a password you do not reuse elsewhere.
        </Motion.p>
      </Motion.form>
    </AuthFormSheet>
  );
};

export default Register;
