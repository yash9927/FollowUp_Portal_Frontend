import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { useAuth } from "../../hooks/useAuth";

// ── Static Professional Input ────────────────────────────────────────────────
const StandardInput = ({ label, type: initialType, value, onChange, icon, id, autoComplete }) => {
  const [focused, setFocused] = useState(false);
  const [showPass, setShowPass] = useState(false);
  const isPassword = initialType === "password";
  const type = isPassword ? (showPass ? "text" : "password") : initialType;

  return (
    <div className="relative group">
      {/* Outer focus glow */}
      <motion.div
        className="absolute inset-0 rounded-2xl pointer-events-none"
        animate={{
          boxShadow: focused
            ? "0 0 0 3px rgba(19, 43, 95, 0.12), 0 8px 32px rgba(19, 43, 95, 0.10)"
            : "0 0 0 1px rgba(19, 43, 95, 0.15)",
        }}
        transition={{ duration: 0.2 }}
      />

      {/* Input Container */}
      <div
        className="relative flex items-center rounded-2xl overflow-hidden min-h-[60px]"
        style={{ background: "rgba(255, 255, 255, 0.8)", backdropFilter: "blur(12px)" }}
      >
        {/* Left Icon */}
        <div
          className="absolute left-4 flex items-center justify-center transition-colors duration-200"
          style={{ color: focused ? "#132b5f" : "#9ca3af" }}
        >
          {icon}
        </div>

        {/* Stacked Label and Input Container */}
        <div className="flex flex-col justify-center w-full pl-11 pr-10 py-2">
          <label
            htmlFor={id}
            className="text-[11px] font-semibold tracking-wider uppercase mb-0.5 transition-colors duration-200 cursor-text select-none"
            style={{
              color: focused ? "#132b5f" : "#64748b",
              fontFamily: "'Outfit', sans-serif",
            }}
          >
            {label}
          </label>
          <input
            id={id}
            type={type}
            value={value}
            onChange={onChange}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            autoComplete={autoComplete}
            required
            className="w-full text-sm outline-none bg-transparent font-medium"
            style={{
              color: "#132b5f",
              fontFamily: "'Outfit', sans-serif",
              letterSpacing: isPassword && !showPass && value.length > 0 ? "0.15em" : "0.01em",
            }}
          />
        </div>

        {/* Password Toggle */}
        {isPassword && (
          <button
            type="button"
            onClick={() => setShowPass((p) => !p)}
            className="absolute right-4 flex items-center justify-center opacity-50 hover:opacity-100 transition-opacity"
            tabIndex={-1}
            style={{ color: "#132b5f" }}
          >
            {showPass ? (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17.94 17.94A10.94 10.94 0 0 1 12 19C7 19 2.73 15.11 1 12c.93-1.93 2.48-3.58 4.36-4.73M9.88 9.88A3 3 0 0 1 14.12 14.12M3 3l18 18" strokeLinecap="round" /></svg>
            ) : (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" /><circle cx="12" cy="12" r="3" /></svg>
            )}
          </button>
        )}
      </div>
    </div>
  );
};

// ── Background ───────────────────────────────────────────────────────────────
const MeshBackground = () => (
  <div className="fixed inset-0 overflow-hidden" style={{ background: "#f1f5f9" }}>
    <motion.div
      className="absolute rounded-full pointer-events-none"
      style={{
        width: 700, height: 700,
        background: "radial-gradient(circle, rgba(19, 43, 95, 0.08) 0%, transparent 70%)",
        top: -150, left: -100,
      }}
      animate={{ x: [0, 40, 0], y: [0, 30, 0] }}
      transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
    />
    <motion.div
      className="absolute rounded-full pointer-events-none"
      style={{
        width: 500, height: 500,
        background: "radial-gradient(circle, rgba(30, 95, 217, 0.06) 0%, transparent 70%)",
        bottom: -50, right: -50,
      }}
      animate={{ x: [0, -30, 0], y: [0, -20, 0] }}
      transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
    />
  </div>
);

// ── Main Page ────────────────────────────────────────────────────────────────
const RegisterCLR = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [localError, setLocalError] = useState('');
  
  const { register, isLoading, error } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      setLocalError('Passwords do not match');
      return;
    }
    setLocalError('');
    const result = await register({ name, email, password });
    if (result.success) {
      navigate('/dashboard');
    }
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@600&family=Outfit:wght@400;500;600&display=swap');
      `}</style>

      <MeshBackground />

      <div className="relative min-h-screen flex items-center justify-center px-4 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-md"
        >
          <div
            className="relative rounded-3xl p-8 md:p-10 border"
            style={{
              background: "rgba(255, 255, 255, 0.85)",
              backdropFilter: "blur(40px) saturate(1.2)",
              borderColor: "rgba(19, 43, 95, 0.1)",
              boxShadow: "0 25px 50px -12px rgba(19, 43, 95, 0.15)",
            }}
          >
            {/* Header */}
            <div className="text-center mb-10">
              <div className="flex justify-center mb-4">
                <div
                  className="w-12 h-12 rounded-2xl flex items-center justify-center shadow-lg"
                  style={{ background: "linear-gradient(135deg, #132b5f 0%, #1e5fd9 100%)" }}
                >
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><line x1="19" y1="8" x2="19" y2="14"/><line x1="22" y1="11" x2="16" y2="11"/>
                  </svg>
                </div>
              </div>
              <h1 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "28px", color: "#132b5f" }}>
                Create Account
              </h1>
              <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "14px", color: "#64748b", marginTop: "4px" }}>
                Start managing your follow-ups
              </p>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-3.5">
              <StandardInput
                id="name"
                label="Full name"
                type="text"
                value={name}
                onChange={(e) => { setName(e.target.value); setLocalError(''); }}
                icon={<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>}
              />
              <StandardInput
                id="email"
                label="Email address"
                type="email"
                value={email}
                onChange={(e) => { setEmail(e.target.value); setLocalError(''); }}
                icon={<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><path d="m22 6-10 7L2 6"/></svg>}
              />
              <StandardInput
                id="password"
                label="Password"
                type="password"
                value={password}
                onChange={(e) => { setPassword(e.target.value); setLocalError(''); }}
                icon={<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>}
              />
              <StandardInput
                id="confirmPassword"
                label="Confirm Password"
                type="password"
                value={confirmPassword}
                onChange={(e) => { setConfirmPassword(e.target.value); setLocalError(''); }}
                icon={<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>}
              />

              {/* Error Display */}
              <AnimatePresence>
                {(localError || error) && (
                  <motion.div 
                    initial={{ opacity: 0, height: 0 }} 
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="p-3 mt-2 rounded-xl text-xs text-center border bg-red-50 border-red-100 text-red-600 font-medium">
                      {localError || error}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <motion.button
                type="submit"
                disabled={isLoading}
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
                className="w-full py-3.5 mt-4 rounded-2xl text-white font-medium shadow-lg transition-all"
                style={{ 
                  background: "#132b5f",
                  fontFamily: "'Outfit', sans-serif",
                  opacity: isLoading ? 0.8 : 1
                }}
              >
                {isLoading ? "Creating account..." : "Sign up"}
              </motion.button>
            </form>

            <div className="mt-8 text-center text-sm">
              <span style={{ color: "#64748b", fontFamily: "'Outfit', sans-serif" }}>Already have an account? </span>
              <Link 
                to="/login" 
                className="font-semibold hover:underline transition-colors" 
                style={{ color: "#132b5f", fontFamily: "'Outfit', sans-serif" }}
              >
                Sign in
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </>
  );
};

export default RegisterCLR;