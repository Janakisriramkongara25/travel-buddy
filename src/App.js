import { 
  getAuth, 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword 
} from "firebase/auth";
import app from "./firebase";
import { useState } from "react";
function App() {
  const auth = getAuth(app);

const [email, setEmail] = useState("");
const [password, setPassword] = useState("");

const handleSignup = () => {
  createUserWithEmailAndPassword(auth, email, password)
    .then((userCredential) => {
      alert("Signup Successful 🎉");
      console.log(userCredential.user);
    })
    .catch((error) => {
      alert(error.message);
    });
};
const handleLogin = () => {
  signInWithEmailAndPassword(auth, email, password)
    .then((userCredential) => {
      alert("Login Successful ✅");
      console.log(userCredential.user);
    })
    .catch((error) => {
      alert(error.message);
    });
};
  return (
    <div style={{ fontFamily: "Arial", textAlign: "center" }}>
      
      {/* Navbar */}
      <div style={{ background: "#2563eb", color: "white", padding: "15px" }}>
        <h2>🌍 Travel Buddy</h2>
      </div>

      {/* Hero Section */}
      <div style={{ marginTop: "40px" }}>
        <h1>Find Your Travel Partner ✈️</h1>
        <p>Connect with people who love traveling</p>
      </div>

      {/* Search Section */}
      <div style={{ marginTop: "30px" }}>
        <input placeholder="Destination" style={{ padding: "10px", margin: "5px" }} />
        <input type="date" style={{ padding: "10px", margin: "5px" }} />
        
        <select style={{ padding: "10px", margin: "5px" }}>
          <option>Budget</option>
          <option>Low</option>
          <option>Medium</option>
          <option>High</option>
        </select>

        <br />
        <button style={{ marginTop: "10px", padding: "10px 20px", background: "#2563eb", color: "white", border: "none" }}>
          Search
        </button>
      </div>

      {/* Login Section */}
      <div style={{ marginTop: "40px" }}>
        <h3>Login / Signup</h3>
        <input 
  placeholder="Email" 
  style={{ padding: "10px", margin: "5px" }}
  onChange={(e) => setEmail(e.target.value)}
/>

<input 
  type="password" 
  placeholder="Password" 
  style={{ padding: "10px", margin: "5px" }}
  onChange={(e) => setPassword(e.target.value)}
/>

<br />

<button 
  style={{ padding: "10px", margin: "5px", background: "green", color: "white" }}
  onClick={handleSignup}
>
  Signup
</button>
<button 
  style={{ padding: "10px", margin: "5px", background: "blue", color: "white" }}
  onClick={handleLogin}
>
  Login
</button>
      </div>

      {/* Chat Section */}
      <div style={{ marginTop: "40px" }}>
        <h3>Chat</h3>
        <div style={{ border: "1px solid gray", height: "100px", width: "300px", margin: "auto", padding: "10px" }}>
          <p>👤 Rahul: Going Goa?</p>
          <p>👤 You: Yes!</p>
        </div>
      </div>

    </div>
  );
}

export default App;