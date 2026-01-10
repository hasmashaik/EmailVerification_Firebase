import { useState } from "react";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  sendEmailVerification,
  deleteUser,
} from "firebase/auth";
import { auth } from "../firebase";

export default function AuthCard() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [user, setUser] = useState(null);

  // 🔹 REGISTER
  const register = async () => {
    try {
      const res = await createUserWithEmailAndPassword(auth, email, password);
      await sendEmailVerification(res.user);
      setUser(res.user);
      alert("Verification email sent. Check inbox.");
    } catch (err) {
      alert(err.message);
    }
  };

  // 🔹 LOGIN
  const login = async () => {
    try {
      const res = await signInWithEmailAndPassword(auth, email, password);
      if (!res.user.emailVerified) {
        setUser(res.user);
        alert("Please verify your email first!");
        return;
      }
      setUser(res.user);
      alert("Login successful ✅");
    } catch (err) {
      alert(err.message);
    }
  };

  // 🔥 DELETE ACCOUNT (FOR REUSING SAME EMAIL)
  const deleteAccount = async () => {
    if (!auth.currentUser) {
      alert("Login first to delete account");
      return;
    }

    try {
      await deleteUser(auth.currentUser);
      setUser(null);
      setEmail("");
      setPassword("");
      alert("Account deleted. You can register again.");
    } catch (err) {
      alert("Please login again before deleting.");
    }
  };

  return (
    <div className="card">
      <h2>Firebase Email Auth</h2>

      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <button onClick={register}>Register</button>
      <button className="login" onClick={login}>
        Login
      </button>

      {/* 🔥 DELETE BUTTON */}
      {user && (
        <button
          style={{
            marginTop: "10px",
            background: "#e53935",
            color: "white",
          }}
          onClick={deleteAccount}
        >
          Delete Account (Reuse Email)
        </button>
      )}
    </div>
  );
}
