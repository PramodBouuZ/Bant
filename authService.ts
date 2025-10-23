import { auth, db } from "../firebase";
import { createUserWithEmailAndPassword, signInWithEmailAndPassword, GoogleAuthProvider, signInWithPopup, User } from "firebase/auth";
import { doc, setDoc, getDoc } from "firebase/firestore";

// Register a new user with role
export async function registerUser(email: string, password: string, name: string, phone: string, role: "user" | "vendor") {
  const userCredential = await createUserWithEmailAndPassword(auth, email, password);
  const user = userCredential.user;
  // Save additional user info in Firestore
  if (role === "vendor") {
    await setDoc(doc(db, "vendors", user.uid), {
      name,
      email,
      phone,
      role,
      walletBalance: 0,
      categories: [],
      totalLeadsPurchased: 0,
      createdAt: new Date(),
    });
  } else {
    await setDoc(doc(db, "users", user.uid), {
      name,
      email,
      phone,
      role,
      rewardPoints: 0,
      createdAt: new Date(),
    });
  }
  return user;
}

// Sign in user
export function loginUser(email: string, password: string) {
  return signInWithEmailAndPassword(auth, email, password);
}

// Google login
export async function googleLogin(role: "user" | "vendor") {
  const provider = new GoogleAuthProvider();
  const result = await signInWithPopup(auth, provider);
  const user = result.user;

  // Check if user doc exists, if not, create it
  const userDoc = await getDoc(doc(db, role === "vendor" ? "vendors" : "users", user.uid));
  if (!userDoc.exists()) {
    if (role === "vendor") {
      await setDoc(doc(db, "vendors", user.uid), {
        name: user.displayName,
        email: user.email,
        phone: "",
        role,
        walletBalance: 0,
        categories: [],
        totalLeadsPurchased: 0,
        createdAt: new Date(),
      });
    } else {
      await setDoc(doc(db, "users", user.uid), {
        name: user.displayName,
        email: user.email,
        phone: "",
        role,
        rewardPoints: 0,
        createdAt: new Date(),
      });
    }
  }
  return user;
}

// Get user role from Firestore
export async function getUserRole(uid: string): Promise<"user" | "vendor" | "admin" | null> {
  const userDoc = await getDoc(doc(db, "users", uid));
  if (userDoc.exists()) return "user";
  const vendorDoc = await getDoc(doc(db, "vendors", uid));
  if (vendorDoc.exists()) return "vendor";
  // You may add admin logic here if needed
  return null;
}