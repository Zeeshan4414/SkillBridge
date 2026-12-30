import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { AnimatePresence, motion as Motion } from "motion/react";
import { EnvelopeIcon, ExclamationCircleIcon, LockClosedIcon } from "@heroicons/react/24/outline";
import axios from "../api/axios";
import AuthLayout, { AuthFooterLink } from "./authLayout";
import Button from "../components/ui/button";
import Checkbox from "../components/ui/checkbox";
import Input from "../components/ui/input";
import { fadeUp, staggerContainer } from "../lib/motion";

import { EMAIL_PATTERN, loginProgress } from "./bridge-progress";

const Login = () => {
  const [form, setForm] = useState({ email: "", password: "" });
  const [fieldErrors, setFieldErrors] = useState({});
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  // UI only for now — token storage is unchanged either way.
  const [remember, setRemember] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setFieldErrors((prev) => ({ ...prev, [e.target.name]: undefined }));
  };

  const validate = () => {
    const errors = {};
    if (!form.email.trim()) errors.email = "Email is required";
    else if (!EMAIL_PATTERN.test(form.email.trim())) errors.email = "Enter a valid email address";
    if (!form.password) errors.password = "Password is required";
    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submitting || !validate()) return;
    setError("");
    setSubmitting(true);
    try {
      const res = await axios.post("/auth/login", form);
      localStorage.setItem("token", res.data.accessToken);
      localStorage.setItem("role", res.data.user.role);
      localStorage.setItem("name", res.data.user.name);
      setSuccess(true);
      setTimeout(() => navigate("/dashboard"), 550);
    } catch (err) {
      const message = err.response?.data?.message;
      setError(
        Array.isArray(message)
          ? message.join(". ")
          : message || (err.response ? "Login failed. Please try again." : "Network error. Check your connection and try again."),
      );
      setSubmitting(false);
    }
  };

  return (
    <AuthLayout
      direction={-1}
      headlineBefore="Learn by"
      headlineAccent="building."
      stageSubline="Pick up your project where you left it — your mentor, goals and milestones are waiting on the other side."
      progress={loginProgress(form, success)}
      farLabel="Your workspace"
      success={success}
      title="Welcome back"
      subtitle="Sign in to continue to your SkillBridge workspace."
      footer={<AuthFooterLink text="Don't have an account?" to="/register" linkText="Create account" />}
    >
      <Motion.form
        onSubmit={handleSubmit}
        noValidate
        variants={staggerContainer}
        initial="hidden"
        animate="show"
        className="space-y-5"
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
            placeholder="Your password"
            autoComplete="current-password"
            value={form.password}
            onChange={handleChange}
            error={fieldErrors.password}
          />
        </Motion.div>

        <Motion.div variants={fadeUp} className="flex items-center justify-between gap-4">
          <Checkbox label="Remember me" name="remember" checked={remember} onChange={setRemember} />
          {/* No forgot-password API on the server yet — placeholder, not wired. */}
          <span className="shrink-0 cursor-not-allowed text-sm font-medium text-slate-500" title="Password reset is coming soon">
            Forgot password?
          </span>
        </Motion.div>

        <Motion.div variants={fadeUp}>
          <Button type="submit" loading={submitting}>
            {submitting ? "Signing in…" : "Sign in"}
          </Button>
        </Motion.div>
      </Motion.form>
    </AuthLayout>
  );
};

export default Login;
