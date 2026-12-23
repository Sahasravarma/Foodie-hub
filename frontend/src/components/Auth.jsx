import { useState } from "react";

async function hashPassword(password) {
  const bytes = new TextEncoder().encode(password);
  const digest = await crypto.subtle.digest("SHA-256", bytes);
  return Array.from(new Uint8Array(digest))
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("");
}

export default function Auth({ mode, users, onAuthenticate, onSwitch, onClose }) {
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const isRegister = mode === "register";

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setSubmitting(true);

    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") || "").trim();
    const email = String(form.get("email") || "").trim().toLowerCase();
    const password = String(form.get("password") || "");

    try {
      if (isRegister) {
        if (!name || !email || password.length < 6) {
          throw new Error("Enter your name, email and a password of at least 6 characters.");
        }
        if (users.some((user) => user.email === email)) {
          throw new Error("An account with this email already exists.");
        }

        const passwordHash = await hashPassword(password);
        onAuthenticate({ name, email, passwordHash }, "register");
        return;
      }

      const passwordHash = await hashPassword(password);
      const user = users.find((item) => item.email === email && item.passwordHash === passwordHash);
      if (!user) {
        throw new Error("The email or password is incorrect.");
      }
      onAuthenticate({ name: user.name, email: user.email }, "login");
    } catch (submitError) {
      setError(submitError.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="auth-page">
      <div className="auth-card">
        <button className="auth-close" onClick={onClose} aria-label="Close authentication page">×</button>
        <div className="auth-brand"><span>🍽️</span> FoodieHub</div>
        <p className="auth-kicker">{isRegister ? "Join FoodieHub" : "Welcome back"}</p>
        <h1>{isRegister ? "Create your account" : "Sign in to your account"}</h1>
        <p className="auth-intro">
          {isRegister
            ? "Save your details and make ordering your favorites even easier."
            : "Sign in to continue ordering delicious food."}
        </p>

        <form className="auth-form" onSubmit={handleSubmit}>
          {isRegister && (
            <label>
              Full name
              <input name="name" type="text" autoComplete="name" placeholder="Your name" required />
            </label>
          )}
          <label>
            Email address
            <input name="email" type="email" autoComplete="email" placeholder="you@example.com" required />
          </label>
          <label>
            Password
            <input name="password" type="password" autoComplete={isRegister ? "new-password" : "current-password"} placeholder={isRegister ? "At least 6 characters" : "Your password"} minLength={isRegister ? 6 : undefined} required />
          </label>
          {error && <p className="auth-error" role="alert">{error}</p>}
          <button className="primary auth-submit" type="submit" disabled={submitting}>
            {submitting ? "Please wait..." : isRegister ? "Create account" : "Sign in"}
          </button>
        </form>

        <p className="auth-switch">
          {isRegister ? "Already have an account?" : "New to FoodieHub?"}
          <button onClick={() => onSwitch(isRegister ? "login" : "register")}>
            {isRegister ? "Sign in" : "Create an account"}
          </button>
        </p>
      </div>
      <div className="auth-art" aria-hidden="true">
        <div className="auth-art-circle">🍲</div>
        <h2>Good food is always closer than you think.</h2>
        <p>Fresh flavors, easy ordering and a delightful meal waiting for you.</p>
      </div>
    </section>
  );
}
