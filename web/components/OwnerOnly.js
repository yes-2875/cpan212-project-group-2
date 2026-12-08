'use client';

import {useAuth} from './AuthProvider';

export default function OwnerOnly({ownerId, children}) {
    const {user} = useAuth();

    if (!user || String(user._id) !== String(ownerId)) {
        return null;
    }
    return children;
}