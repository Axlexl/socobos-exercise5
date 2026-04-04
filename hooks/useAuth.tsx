// hooks/useAuth.tsx
// ═══════════════════════════════════════════════════════════════
// AUTH STORE WITH FIREBASE
//
// Uses Firebase Authentication for login, registration, and Google sign-in.
// ═══════════════════════════════════════════════════════════════

import * as Google from "expo-auth-session/providers/google";
import {
    createUserWithEmailAndPassword,
    GoogleAuthProvider,
    onAuthStateChanged,
    signInWithCredential,
    signInWithEmailAndPassword,
    signOut,
    updateProfile,
} from "firebase/auth";
import React, {
    createContext,
    ReactNode,
    useContext,
    useEffect,
    useRef,
    useState,
} from "react";
import { auth, db } from "../constants/firebaseConfig";
// @ts-ignore
import { doc, setDoc } from "firebase/firestore";

export interface UserProfile {
  email: string;
  firstName?: string;
  lastName?: string;
  avatar?: string;
}

interface AuthContextValue {
  user: UserProfile | null;
  isNewUser: boolean;
  login: (email: string, password: string) => Promise<{ error?: string }>;
  register: (email: string, password: string) => Promise<{ error?: string }>;
  loginWithGoogle: () => Promise<{ error?: string }>;
  logout: () => void;
  setupProfile: (
    firstName: string,
    lastName: string,
    avatarUri?: string,
  ) => Promise<{ error?: string }>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [isNewUser, setIsNewUser] = useState(false);
  const [request, response, promptAsync] = Google.useIdTokenAuthRequest({
    clientId: "your-google-client-id.apps.googleusercontent.com", // Replace with your Google Client ID
  });

  useEffect(() => {
    if (response?.type === "success") {
      const { id_token } = response.params;
      const credential = GoogleAuthProvider.credential(id_token);
      signInWithCredential(auth, credential).catch((error: any) => {
        console.error("Google sign-in error:", error);
      });
    }
  }, [response]);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser: any) => {
      if (firebaseUser) {
        const profile: UserProfile = {
          email: firebaseUser.email!,
          firstName: firebaseUser.displayName?.split(" ")[0],
          lastName: firebaseUser.displayName?.split(" ")[1],
          avatar: firebaseUser.photoURL || undefined,
        };
        setUser(profile);
        setIsNewUser(!firebaseUser.displayName);
      } else {
        setUser(null);
        setIsNewUser(false);
      }
    });
    return unsubscribe;
  }, []);
  // Persists across renders without causing re-renders itself
  const registry = useRef(new Map());

  // Simulates API latency — remove when using a real backend
  const delay = () => new Promise<void>((r) => setTimeout(r, 800));

  // ── LOGIN ──────────────────────────────────────────────────────
  // Step 1: Check if email exists in registry
  // Step 2: Check if password matches
  // Step 3: If both pass → set user → NavigationGuard → /home
  const login = async (
    email: string,
    password: string,
  ): Promise<{ error?: string }> => {
    try {
      await signInWithEmailAndPassword(auth, email, password);
      return {};
    } catch (error: any) {
      return { error: error.message };
    }
  };

  // ── REGISTER ──────────────────────────────────────────────────
  // Step 1: Check if email already registered
  // Step 2: Add to registry
  // Step 3: Set user + isNewUser=true → NavigationGuard → /setup
  const register = async (
    email: string,
    password: string,
  ): Promise<{ error?: string }> => {
    try {
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        email,
        password,
      );
      const user = userCredential.user;

      // Save user data to Firestore
      await setDoc(doc(db, "users", user.uid), {
        email: user.email,
        createdAt: new Date().toISOString(),
      });

      return {};
    } catch (error: unknown) {
      if (error instanceof Error) {
        return { error: error.message };
      }
      return { error: "An unknown error occurred." };
    }
  };

  const loginWithGoogle = async (): Promise<{ error?: string }> => {
    try {
      await promptAsync();
      return {};
    } catch (error: any) {
      return { error: error.message };
    }
  };
  // ── LOGOUT ────────────────────────────────────────────────────
  const logout = () => {
    signOut(auth);
  };

  // Add setupProfile function to update user profile
  const setupProfile = async (
    firstName: string,
    lastName: string,
    avatarUri?: string,
  ): Promise<{ error?: string }> => {
    try {
      if (!auth.currentUser) {
        throw new Error("No user is currently signed in.");
      }

      // Update Firebase Authentication profile first.
      await updateProfile(auth.currentUser, {
        displayName: `${firstName} ${lastName}`,
        photoURL: avatarUri || null,
      });

      // Mark user as no longer new early so the route guard can settle.
      setIsNewUser(false);

      // Reload the current user so auth state reflects the updated profile.
      await auth.currentUser.reload();

      // Update Firestore user document with only valid values.
      const userDocData: Record<string, unknown> = {
        firstName,
        lastName,
      };
      if (avatarUri) {
        userDocData.avatar = avatarUri;
      }
      await setDoc(doc(db, "users", auth.currentUser.uid), userDocData, {
        merge: true,
      });

      // Update local user state immediately.
      setUser({
        email: auth.currentUser.email || "",
        firstName,
        lastName,
        avatar: avatarUri,
      });

      return {};
    } catch (error: any) {
      return { error: error.message };
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isNewUser,
        login,
        register,
        loginWithGoogle,
        logout,
        setupProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside <AuthProvider>");
  return ctx;
}
