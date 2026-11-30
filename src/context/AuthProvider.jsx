import { useEffect, useState } from "react";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithPopup,
  GoogleAuthProvider,
  signOut,
  onAuthStateChanged,
  updateProfile,
} from "firebase/auth";

import { auth } from "../firebase.js";
import { AuthContext } from "./auth-context.js";
import { ensureUserProfile, subscribeToProfile } from "../services/users.js";

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let stopProfile = () => {};

    const stopAuth = onAuthStateChanged(auth, async (currentUser) => {
      stopProfile();
      stopProfile = () => {};

      setUser(currentUser);
      setProfile(null);

      if (!currentUser) {
        setLoading(false);
        return;
      }

      setLoading(true);

      try {
        await ensureUserProfile(currentUser);

        // Ignore stale authentication callbacks.
        if (auth.currentUser?.uid !== currentUser.uid) return;

        stopProfile = subscribeToProfile(
          currentUser.uid,
          (p) => {
            setProfile(p);
            setLoading(false);
          },
          (err) => {
            console.error(err);
            setLoading(false);
          },
        );
      } catch (err) {
        console.error("Profile setup failed:", err);
        setLoading(false);
      }
    });

    return () => {
      stopAuth();
      stopProfile();
    };
  }, []);

  async function register(name, email, password) {
    const credential = await createUserWithEmailAndPassword(
      auth,
      email,
      password,
    );

    await updateProfile(credential.user, {
      displayName: name,
    });

    await ensureUserProfile(credential.user, name);

    setUser(credential.user);
    return credential;
  }

  function login(email, password) {
    return signInWithEmailAndPassword(auth, email, password);
  }

  function loginWithGoogle() {
    const provider = new GoogleAuthProvider();
    return signInWithPopup(auth, provider);
  }

  function logout() {
    return signOut(auth);
  }

  const role = profile?.role ?? null;

  const value = {
    user,
    profile,
    role,
    loading,
    register,
    login,
    loginWithGoogle,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
