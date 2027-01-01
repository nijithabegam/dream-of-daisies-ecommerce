import { Eye, EyeOff } from 'lucide-react';
import React, { useState } from 'react';
import { Link } from 'react-router-dom';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState('');

  function submit(event) {
    event.preventDefault();
    setMessage('');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setMessageType('error');
      setMessage('Please enter a valid email address.');
      return;
    }
    if (password.length < 8) {
      setMessageType('error');
      setMessage('Please enter a password with at least 8 characters.');
      return;
    }
    setMessageType('success');
    setMessage('This is a demo sign-in form. Authentication is not connected, and your password has not been saved.');
    setPassword('');
  }

  return (
    <section className="login-page">
      <div className="login-visual"><img src="https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=1200&q=85" alt="Daisies and soft pink flowers" /><div><span>✿</span><p>A little pause<br />just for you.</p></div></div>
      <div className="login-form-wrap">
        <Link className="login-back" to="/">← Back to the garden</Link>
        <div className="login-form-content"><span className="eyebrow">Your little corner</span><h1>Welcome <i>Back</i></h1><p className="login-intro">Sign in to pick up where your self-care ritual left off.</p>
          <form onSubmit={submit} noValidate>
            <label htmlFor="login-email">Email address</label>
            <input id="login-email" type="email" autoComplete="email" placeholder="you@example.com" value={email} onChange={(event) => setEmail(event.target.value)} />
            <label htmlFor="login-password">Password</label>
            <div className="password-field"><input id="login-password" type={showPassword ? 'text' : 'password'} autoComplete="current-password" placeholder="At least 8 characters" value={password} onChange={(event) => setPassword(event.target.value)} /><button type="button" className="password-toggle" aria-label={showPassword ? 'Hide password' : 'Show password'} onClick={() => setShowPassword(!showPassword)}>{showPassword ? <EyeOff size={18} /> : <Eye size={18} />}</button></div>
            <button type="submit" className="button button-primary login-submit">Log in <span>→</span></button>
            <p className={`login-message ${messageType}`} aria-live="polite">{message}</p>
          </form>
          <p className="demo-caption">Frontend demonstration only — no real authentication and no password storage.</p>
        </div>
      </div>
    </section>
  );
}
