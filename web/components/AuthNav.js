'use client';

import Link from 'next/link';
import { useAuth } from './AuthProvider';

export default function AuthNav() {
    const {user, setUser} = useAuth();

    async function handleLogout() {
        await fetch('/api/auth/logout', {method: 'POST'});
        setUser(null);
        window.location.assign('/watchlists')
    }

    if (user === undefined) {
        return null;
    }

    if (user === null) {
        return (
            <>
            <Link href="/login">Log in</Link>
            <Link href="/register">Register</Link>
            </>
        );
    }

    return (
        <>
            <span>{user.name}</span>
            <button type="button" onClick={handleLogout}>Log out</button>
        </>
    )
}