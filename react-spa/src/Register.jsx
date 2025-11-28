import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from './api';

function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [passwordConfirmation, setPasswordConfirmation] = useState('');
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      await api.get('/sanctum/csrf-cookie');
      await api.post('/register', {
        name,
        email,
        password,
        password_confirmation: passwordConfirmation,
      });
      navigate('/login');
    } catch (err) {
      console.error(err);
      alert('Registration failed');
    }
  };

  return (
    <form
      onSubmit={handleRegister}
      style={{
        maxWidth: "400px",
        margin: "40px auto",
        padding: "30px",
        borderRadius: "16px",
        boxShadow: "0 8px 20px rgba(0,0,0,0.1)",
        display: "flex",
        flexDirection: "column",
        gap: "16px",
        background: "#fff",
        fontFamily: "Inter, sans-serif",
      }}
    >
      <h2
        style={{
          textAlign: "center",
          marginBottom: "10px",
          fontSize: "24px",
          fontWeight: "600",
          color: "#333",
        }}
      >
        Register
      </h2>

      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Name"
        style={{
          padding: "12px 14px",
          borderRadius: "10px",
          border: "1px solid #ccc",
          fontSize: "15px",
        }}
      />

      <input
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Email"
        style={{
          padding: "12px 14px",
          borderRadius: "10px",
          border: "1px solid #ccc",
          fontSize: "15px",
        }}
      />

      <input
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        placeholder="Password"
        style={{
          padding: "12px 14px",
          borderRadius: "10px",
          border: "1px solid #ccc",
          fontSize: "15px",
        }}
      />

      <input
        type="password"
        value={passwordConfirmation}
        onChange={(e) => setPasswordConfirmation(e.target.value)}
        placeholder="Confirm Password"
        style={{
          padding: "12px 14px",
          borderRadius: "10px",
          border: "1px solid #ccc",
          fontSize: "15px",
        }}
      />

      <button
        type="submit"
        style={{
          padding: "12px",
          background: "linear-gradient(135deg, #4f46e5, #6366f1)",
          color: "white",
          borderRadius: "10px",
          border: "none",
          fontSize: "16px",
          fontWeight: "600",
          cursor: "pointer",
          transition: ".2s",
        }}
        onMouseOver={(e) =>
          (e.target.style.opacity = "0.9")
        }
        onMouseOut={(e) =>
          (e.target.style.opacity = "1")
        }
      >
        Register
      </button>

      <p
        style={{
          textAlign: "center",
          fontSize: "14px",
          marginTop: "4px",
        }}
      >
        Already have an account?{" "}
        <Link
          to="/login"
          style={{
            color: "#4f46e5",
            fontWeight: "600",
            textDecoration: "none",
          }}
        >
          Login
        </Link>
      </p>
    </form>
  );

}

export default Register;
