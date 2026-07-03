import { createContext, useContext, useEffect, useState } from 'react';
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  sendPasswordResetEmail,
  signInWithPopup
} from 'firebase/auth';
import { auth, googleProvider, db } from '../firebase/config.js';
import {
  doc,
  setDoc,
  getDoc,
  updateDoc,
  serverTimestamp
} from 'firebase/firestore';

const AuthContext = createContext({});

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (user) {
        const profileRef = doc(db, 'users', user.uid);
        const profileSnap = await getDoc(profileRef);
        if (!profileSnap.exists()) {
          const defaultProfile = {
            uid: user.uid,
            email: user.email,
            displayName: user.displayName || 'Learner',
            createdAt: serverTimestamp(),
            language: 'English',
            level: 1,
            xp: 0,
            coins: 0,
            streak: 0,
            isAdmin: false,
            preferences: {
              theme: 'dark',
              fontSize: 'normal',
              notifications: true,
              animations: true
            }
          };
          await setDoc(profileRef, defaultProfile);
          setCurrentUser({ ...defaultProfile });
        } else {
          setCurrentUser({ id: profileSnap.id, ...profileSnap.data() });
        }
      } else {
        setCurrentUser(null);
      }
      setAuthLoading(false);
    });
    return unsubscribe;
  }, []);

  async function signup(email, password, name) {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;
    await setDoc(doc(db, 'users', user.uid), {
      uid: user.uid,
      email,
      displayName: name,
      createdAt: serverTimestamp(),
      language: 'English',
      level: 1,
      xp: 120,
      coins: 50,
      streak: 1,
      isAdmin: false,
      preferences: {
        theme: 'dark',
        fontSize: 'normal',
        notifications: true,
        animations: true
      }
    });
    setCurrentUser({ uid: user.uid, email, displayName: name });
    return user;
  }

  async function login(email, password) {
    const result = await signInWithEmailAndPassword(auth, email, password);
    return result.user;
  }

  async function loginWithGoogle() {
    const result = await signInWithPopup(auth, googleProvider);
    const user = result.user;
    const profileRef = doc(db, 'users', user.uid);
    const profileSnap = await getDoc(profileRef);
    if (!profileSnap.exists()) {
      await setDoc(profileRef, {
        uid: user.uid,
        email: user.email,
        displayName: user.displayName || 'Learner',
        createdAt: serverTimestamp(),
        language: 'English',
        level: 1,
        xp: 150,
        coins: 70,
        streak: 2,
        isAdmin: false,
        preferences: {
          theme: 'dark',
          fontSize: 'normal',
          notifications: true,
          animations: true
        }
      });
    }
    setCurrentUser({ uid: user.uid, email: user.email, displayName: user.displayName || 'Learner' });
    return user;
  }

  function logout() {
    return signOut(auth);
  }

  function resetPassword(email) {
    return sendPasswordResetEmail(auth, email);
  }

  const value = {
    currentUser,
    authLoading,
    signup,
    login,
    loginWithGoogle,
    logout,
    resetPassword
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}
