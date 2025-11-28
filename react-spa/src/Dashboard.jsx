import React, { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from './api';

function Dashboard() {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    api.get('/api/user')
      .then(res => setUser(res.data))
      .catch(() => navigate('/login'));
  }, [navigate]);

  const handleLogout = async () => {
    try {
      await api.post('/logout');
      navigate('/login');
    } catch (err) {
      console.error(err);
      alert('Logout failed');
    }
  };

  if (!user) {
    return (
      <div style={{
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        fontSize: "20px",
        fontFamily: "Inter, sans-serif",
        color: "#555",
      }}>
        Loading...
      </div>
    );
  }

  return (
    <div style={{
      display: "flex",
      justifyContent: "center",
      marginTop: "60px",
      fontFamily: "Inter, sans-serif",
    }}>
      <div style={{
        width: "420px",
        padding: "32px",
        background: "#ffffff",
        borderRadius: "18px",
        boxShadow: "0 10px 25px rgba(0,0,0,0.08)",
        textAlign: "center",
      }}>
        
        <h1 style={{
          fontSize: "28px",
          fontWeight: "700",
          color: "#222",
          marginBottom: "10px",
        }}>
          Dashboard
        </h1>

        <p style={{
          fontSize: "17px",
          color: "#555",
          marginBottom: "25px",
        }}>
          Welcome, <strong>{user.name}</strong><br />
          <span style={{ fontSize: "14px", color: "#777" }}>
            {user.email}
          </span>
        </p>

        <button
          onClick={handleLogout}
          style={{
            width: "100%",
            padding: "12px",
            background: "linear-gradient(135deg, #ef4444, #dc2626)",
            border: "none",
            borderRadius: "10px",
            color: "#fff",
            fontSize: "16px",
            fontWeight: "600",
            cursor: "pointer",
            marginBottom: "20px",
            transition: "0.2s",
          }}
          onMouseOver={(e) => e.target.style.opacity = "0.9"}
          onMouseOut={(e) => e.target.style.opacity = "1"}
        >
          Logout
        </button>

        <p style={{
          fontSize: "14px",
          color: "#444",
        }}>
          Want to login with another account?{" "}
          <Link
            to="/login"
            style={{
              color: "#4f46e5",
              fontWeight: "600",
              textDecoration: "none",
            }}
          >
            Go to Login
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Dashboard;
