// // src/context/AuthContext.jsx
// import React, { createContext, useEffect, useState } from 'react';

// export const AuthContext = createContext(null);

// const LS_USER_KEY = 'mesmtf_user';
// const LS_USERS_KEY = 'mesmtf_users';

// const DEFAULT_USERS = [
//   { id: 'u-nurse', username: 'nurse', password: 'nurse', role: 'nurse', name: 'Nurse Joy' },
//   { id: 'u-doctor', username: 'doctor', password: 'doctor', role: 'doctor', name: 'Dr. Lee' },
// ];

// export function AuthProvider({ children }) {
//   const [user, setUser] = useState(() => {
//     try {
//       const raw = localStorage.getItem(LS_USER_KEY);
//       return raw ? JSON.parse(raw) : null;
//     } catch {
//       return null;
//     }
//   });

//   // Seed users list once
//   useEffect(() => {
//     try {
//       const raw = localStorage.getItem(LS_USERS_KEY);
//       if (!raw) localStorage.setItem(LS_USERS_KEY, JSON.stringify(DEFAULT_USERS));
//     } catch (err) {
//       // eslint-disable-next-line no-console
//       console.error('AuthProvider init error', err);
//     }
//   }, []);

//   // Persist current user
//   useEffect(() => {
//     try {
//       if (user) localStorage.setItem(LS_USER_KEY, JSON.stringify(user));
//       else localStorage.removeItem(LS_USER_KEY);
//     } catch {
//       // ignore
//     }
//   }, [user]);

//   function _readUsers() {
//     try {
//       const raw = localStorage.getItem(LS_USERS_KEY);
//       return raw ? JSON.parse(raw) : [];
//     } catch {
//       return [];
//     }
//   }

//   async function login({ username, password }) {
//     await new Promise((r) => setTimeout(r, 300));
//     const users = _readUsers();
//     const found = users.find((u) => u.username === String(username));
//     if (!found || found.password !== String(password)) {
//       const err = { response: { data: { detail: 'Invalid username or password' } } };
//       return Promise.reject(err);
//     }
//     const safeUser = { id: found.id, username: found.username, role: found.role, name: found.name };
//     setUser(safeUser);
//     return safeUser;
//   }

//   async function register({ username, password, role = 'nurse', name = '' }) {
//     await new Promise((r) => setTimeout(r, 300));
//     const users = _readUsers();
//     if (users.find((u) => u.username === String(username))) {
//       const err = { response: { data: { detail: 'Username already exists' } } };
//       return Promise.reject(err);
//     }
//     const newUser = {
//       id: `u-${Date.now()}`,
//       username: String(username),
//       password: String(password),
//       role: String(role),
//       name: String(name || username),
//     };
//     users.push(newUser);
//     try {
//       localStorage.setItem(LS_USERS_KEY, JSON.stringify(users));
//     } catch (e) {
//       // eslint-disable-next-line no-console
//       console.error('Failed to persist users', e);
//     }
//     const safeUser = { id: newUser.id, username: newUser.username, role: newUser.role, name: newUser.name };
//     return safeUser;
//   }

//   function logout() {
//     setUser(null);
//   }

//   const value = { user, login, register, logout };
//   return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
// }
