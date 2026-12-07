'use client';

import { useState } from 'react';
import Link from 'next/link';
import styles from '@/app/watchlists/new/page.module.css';

export default function LoginForm({next}) {
  const [message, setMessage] = useState('');
  const [sending, setSending] = useState(false);
 
  async function handleSubmit(event) {
    // Stop the browser from reloading the page. We send the data ourselves.
    event.preventDefault();

    setSending(true);
    setMessage('');

    // Login Form
    const form = new FormData(event.currentTarget);
    const login = {
      email: form.get('email'),
      password: form.get('password'),
    };

    try {
      // Send to API
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(login),                     
      });
      const body = await res.json();

      // 400 Error: Invalid password or email 
      if (!res.ok) {
        setMessage(body.error.message);
        setSending(false);
        return; 
      }

      window.location.assign(next);

    } catch (err) {
      setMessage('ERROR reaching the API');
      setSending(false);
    }
  }

  // TODO make style
  return (
    <>
      {message && (
        <p className={styles.summary} role="alert">
          {message}
        </p>
      )}

      <form className={styles.form} onSubmit={handleSubmit}>
        <div className={styles.field}>
          <label htmlFor="email">Email</label>
          <input id="email" name="email" type="email" autoComplete="email" required />
        </div>

        <div className={styles.field}>
          <label htmlFor="password">Password</label>
          {/* current-password lets a password manager fill in the saved password. */}
          <input id="password" name="password" type="password" autoComplete="current-password" required />
        </div>

        <button className={styles.submit} type="submit" disabled={sending}>
          Log in
        </button>
      </form>

      <p>
        New here? <Link href={'/register?next=' + encodeURIComponent(next)}>Create an account</Link>
      </p>
    </>
  );
}