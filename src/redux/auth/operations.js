import { createAsyncThunk } from '@reduxjs/toolkit';
import { auth, db } from '../../firebase';
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
  onAuthStateChanged,
} from 'firebase/auth';
import {
  doc,
  getDoc,
  setDoc,
  arrayUnion,
  arrayRemove,
  serverTimestamp,
} from 'firebase/firestore';

// Хелпер для читабельних помилок SDK
const pretty = e =>
  e?.code?.startsWith('auth/')
    ? e.code.replace('auth/', '').replace(/-/g, ' ')
    : e?.message || 'Unknown error';

// ======================== REGISTER ========================
export const registerUser = createAsyncThunk(
  'auth/register',
  async ({ name, email, password }, { rejectWithValue }) => {
    try {
      const cred = await createUserWithEmailAndPassword(auth, email, password);
      if (name) await updateProfile(cred.user, { displayName: name });

      // створюємо/мерджимо профіль юзера у Firestore
      const userRef = doc(db, 'users', cred.user.uid);
      await setDoc(
        userRef,
        {
          uid: cred.user.uid,
          email: cred.user.email,
          name: name || null,
          favorites: [],
          createdAt: serverTimestamp(),
        },
        { merge: true }
      );

      return {
        uid: cred.user.uid,
        email: cred.user.email,
        name: name || cred.user.displayName || null,
        favorites: [],
      };
    } catch (e) {
      return rejectWithValue(pretty(e));
    }
  }
);

// ========================== LOGIN =========================
export const loginUser = createAsyncThunk(
  'auth/login',
  async ({ email, password }, { rejectWithValue }) => {
    try {
      const cred = await signInWithEmailAndPassword(auth, email, password);
      const snap = await getDoc(doc(db, 'users', cred.user.uid));
      const favorites = snap.exists() ? snap.data().favorites || [] : [];

      return {
        uid: cred.user.uid,
        email: cred.user.email,
        name:
          cred.user.displayName || (snap.exists() ? snap.data().name : null),
        favorites,
      };
    } catch (e) {
      return rejectWithValue(pretty(e));
    }
  }
);

// ========================== LOGOUT ========================
export const logOut = createAsyncThunk(
  'auth/logOut',
  async (_, { rejectWithValue }) => {
    try {
      await signOut(auth);
      return true;
    } catch (e) {
      return rejectWithValue(pretty(e));
    }
  }
);

// ======================== REFRESH ========================
export const refreshUser = createAsyncThunk(
  'auth/refreshUser',
  async (_, { rejectWithValue }) => {
    try {
      const user = await new Promise(resolve => {
        const unsub = onAuthStateChanged(auth, u => {
          unsub();
          resolve(u || null);
        });
      });

      if (!user) return null;

      const snap = await getDoc(doc(db, 'users', user.uid));
      const favorites = snap.exists() ? snap.data().favorites || [] : [];

      return {
        uid: user.uid,
        email: user.email,
        name: user.displayName || (snap.exists() ? snap.data().name : null),
        favorites,
      };
    } catch (e) {
      return rejectWithValue(pretty(e));
    }
  }
);

// ===================== FAVORITES: ADD =====================
export const addToFavorite = createAsyncThunk(
  'auth/addToFavorite',
  async (teacherId, { getState, rejectWithValue }) => {
    try {
      const uid = auth.currentUser?.uid || getState().auth.user.uid;
      if (!uid) throw new Error('not authenticated');

      // Створить документ, якщо його ще не існує
      await setDoc(
        doc(db, 'users', uid),
        { favorites: arrayUnion(String(teacherId)) },
        { merge: true }
      );
      const snap = await getDoc(doc(db, 'users', uid));
      const favorites = snap.exists()
        ? (snap.data().favorites || []).map(String)
        : [];
      return favorites; // <-- повертаємо увесь масив
    } catch (e) {
      return rejectWithValue(pretty(e));
    }
  }
);

// =================== FAVORITES: REMOVE ====================
export const removeFromFavorites = createAsyncThunk(
  'auth/removeFromFavorites',
  async (teacherId, { getState, rejectWithValue }) => {
    try {
      const uid = auth.currentUser?.uid || getState().auth.user.uid;
      if (!uid) throw new Error('not authenticated');

      // Якщо документ гарантовано існує — можна використати updateDoc
      await setDoc(
        doc(db, 'users', uid),
        { favorites: arrayRemove(String(teacherId)) },
        { merge: true }
      );

      const snap = await getDoc(doc(db, 'users', uid));
      const favorites = snap.exists()
        ? (snap.data().favorites || []).map(String)
        : [];
      return favorites;
    } catch (e) {
      return rejectWithValue(pretty(e));
    }
  }
);
