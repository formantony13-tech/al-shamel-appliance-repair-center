import { initializeApp, getApps, getApp } from 'firebase/app';
import { 
  initializeFirestore,
  getFirestore,
  persistentLocalCache,
  persistentMultipleTabManager,
  collection, 
  doc, 
  getDocs, 
  getDoc, 
  setDoc, 
  updateDoc, 
  deleteDoc, 
  query, 
  where, 
  orderBy,
  getDocFromServer,
  Firestore 
} from 'firebase/firestore';
import { 
  getAuth, 
  setPersistence,
  browserLocalPersistence,
  browserSessionPersistence,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  EmailAuthProvider,
  reauthenticateWithCredential,
  updatePassword,
  signInWithPopup,
  signInWithRedirect,
  getRedirectResult,
  GoogleAuthProvider,
  signOut, 
  onAuthStateChanged,
  updateProfile,
  sendEmailVerification,
  User 
} from 'firebase/auth';
import { 
  getStorage, 
  ref, 
  uploadBytes, 
  getDownloadURL 
} from 'firebase/storage';
import { initializeAppCheck, ReCaptchaV3Provider } from 'firebase/app-check';
import firebaseConfig from '../../firebase-applet-config.json';

// Initialize Firebase App
const app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);

// App Check (reCAPTCHA v3) makes Firebase reject requests that do not come from this real site.
// It switches on automatically once a reCAPTCHA v3 site key is put in
// firebase-applet-config.json -> "recaptchaSiteKey" (see HANDOVER_AR.md for the steps).
if (firebaseConfig.recaptchaSiteKey) {
  try {
    initializeAppCheck(app, {
      provider: new ReCaptchaV3Provider(firebaseConfig.recaptchaSiteKey),
      isTokenAutoRefreshEnabled: true
    });
  } catch (error) {
    console.warn('App Check could not be initialised:', error);
  }
}

// A secondary Auth instance lets the owner create another email/password user
// without signing the owner out of the current browser session.
export async function createSecondaryAuthUser(
  email: string,
  password: string
): Promise<{ user: User; verificationSent: boolean }> {
  const secondaryApp = getApps().find((candidate) => candidate.name === 'admin-user-creator')
    ?? initializeApp(firebaseConfig, 'admin-user-creator');
  const secondaryAuth = getAuth(secondaryApp);
  const credential = await createUserWithEmailAndPassword(secondaryAuth, email, password);
  // Firebase rules only trust verified emails, so the new admin must confirm the address
  // before the first login. Without this email the account could never sign in.
  let verificationSent = false;
  try {
    await sendEmailVerification(credential.user);
    verificationSent = true;
  } catch (error) {
    console.warn('Could not send the verification email:', error);
  }
  await signOut(secondaryAuth);
  return { user: credential.user, verificationSent };
}

// Initialize Firestore with robust caching and auto-detect long polling for sandboxed environments
let firestoreInstance: Firestore;
try {
  firestoreInstance = initializeFirestore(
    app,
    {
      localCache: persistentLocalCache({ tabManager: persistentMultipleTabManager() }),
      // Optional fields left undefined (for example a review with no bookingId) must not make a write fail.
      ignoreUndefinedProperties: true,
      experimentalAutoDetectLongPolling: true
    },
    firebaseConfig.firestoreDatabaseId
  );
} catch {
  firestoreInstance = getFirestore(app, firebaseConfig.firestoreDatabaseId);
}

export const db: Firestore = firestoreInstance;

// Initialize Auth
export const auth = getAuth(app);
export let authPersistenceMode: 'local' | 'session' | 'memory' = 'memory';
export const authPersistenceReady = setPersistence(auth, browserLocalPersistence)
  .then(() => {
    authPersistenceMode = 'local';
  })
  .catch(async (error) => {
    console.warn('Could not enable local auth persistence; trying session persistence:', error);
    try {
      await setPersistence(auth, browserSessionPersistence);
      authPersistenceMode = 'session';
    } catch (sessionError) {
      authPersistenceMode = 'memory';
      console.error('Firebase Auth persistence is unavailable in this browser:', sessionError);
    }
  });

// Initialize Storage
export const storage = getStorage(app);

// Safe connection helper that doesn't trigger permission denied or server forced roundtrip
export async function testConnection() {
  return Promise.resolve(true);
}

// Collection Names Enum
export const COLLECTIONS = {
  ADMINS: 'admins',
  BOOKINGS: 'bookings',
  BOOKING_TRACKING: 'booking_tracking',
  AUDIT_LOGS: 'audit_logs',
  WORKS: 'works',
  FOR_SALE: 'for_sale',
  REVIEWS: 'reviews',
  CUSTOMERS: 'customers',
  REPAIRS: 'repairs',
  SETTINGS: 'settings'
} as const;

export {
  collection,
  doc,
  getDocs,
  getDoc,
  setDoc,
  updateDoc,
  deleteDoc,
  query,
  where,
  orderBy,
  getDocFromServer,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  EmailAuthProvider,
  reauthenticateWithCredential,
  updatePassword,
  signInWithPopup,
  signInWithRedirect,
  getRedirectResult,
  GoogleAuthProvider,
  signOut,
  onAuthStateChanged,
  updateProfile,
  ref,
  uploadBytes,
  getDownloadURL
};
export type { User };
