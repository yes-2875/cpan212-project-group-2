'use client';

import { useEffect } from 'react';
import styles from './DarkMode.module.css';

export default function DarkMode() {

  useEffect(() => {
    const dark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
  }, []);

  function handleClick() {
    const html = document.documentElement;
    html.dataset.theme = html.dataset.theme === 'dark' ? 'light' : 'dark';
  }

  return (
    <button
      type="button"
      className={styles.toggle}
      onClick={handleClick}
      title="Dark Mode Toggle"
    >
      <span className={styles.symbol}>◐</span>
    </button>
  );
}