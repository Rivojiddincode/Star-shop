'use client';
import { createContext } from 'react';

export const UserContext = createContext<any>({ user: null, setUser: () => {}, loading: true, telegramId: '0' });
