import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from './api';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      await api.get('/sanctum/csrf-cookie');
      await api.post('/login', { email, password });
      navigate('/');
    } catch (err) {
      console.error(err);
      alert('Login failed');
    }
  };

   const styles = {
    container: {
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      height: "100vh",
      background: "#f7f7f7",
    },
    form: {
      width: "100%",
      maxWidth: "360px",
      padding: "30px",
      borderRadius: "12px",
      background: "white",
      boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
      display: "flex",
      flexDirection: "column",
      gap: "15px",
    },
    title: {
      margin: 0,
      textAlign: "center",
      fontSize: "24px",
      fontWeight: "600",
      color: "#333",
    },
    input: {
      padding: "12px 14px",
      borderRadius: "8px",
      border: "1px solid #dcdcdc",
      fontSize: "15px",
      outline: "none",
      transition: "all 0.2s",
    },
    button: {
      padding: "12px 14px",
      borderRadius: "8px",
      background: "#4f46e5",
      color: "white",
      fontSize: "16px",
      border: "none",
      cursor: "pointer",
      fontWeight: "500",
      transition: "background 0.2s",
    },
    link: {
      color: "#4f46e5",
      textDecoration: "none",
      fontWeight: "500",
    },
    text: {
      textAlign: "center",
      fontSize: "14px",
      marginTop: "10px",
      color: "#555",
    },
  };

  return (
    <div style={styles.container}>
      <form onSubmit={handleLogin} style={styles.form}>
        <h2 style={styles.title}>Login</h2>

        <input
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email"
          style={styles.input}
        />

        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Password"
          style={styles.input}
        />

        <button type="submit" style={styles.button}>
          Login
        </button>

        <p style={styles.text}>
          No account? <Link to="/register" style={styles.link}>Register</Link>
        </p>
      </form>
    </div>
  );
}

export default Login;
