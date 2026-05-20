import {
  useEffect,
  useState
} from "react";

import {
  FaUsers,
  FaUserPlus,
  FaSignOutAlt
} from "react-icons/fa";

import {
  useNavigate
} from "react-router-dom";

const [stats, setStats] =
  useState({

    total_users: 0,

    total_employees: 0
  });

function Dashboard() {

  const navigate = useNavigate();

  // =========================
  // LOGOUT
  // =========================

  const handleLogout = () => {

    localStorage.removeItem(
      "token"
    );

    navigate("/");
  };

  return (

    <div style={styles.container}>

      {/* SIDEBAR */}

      <div style={styles.sidebar}>

        <h1 style={styles.logo}>
          EMS
        </h1>

        <div style={styles.menu}>

          <button
            style={styles.menuButton}
            onClick={() =>
              navigate("/dashboard")
            }
          >
            Dashboard
          </button>

          <button
            style={styles.menuButton}
            onClick={() =>
              navigate("/employees")
            }
          >
            Employees
          </button>

          <button
            style={styles.menuButton}
            onClick={() =>
              navigate("/add-employee")
            }
          >
            Add Employee
          </button>

        </div>

        {/* LOGOUT */}

        <button
          style={styles.logoutButton}
          onClick={handleLogout}
        >

          <FaSignOutAlt />

          Logout

        </button>

      </div>

      {/* MAIN CONTENT */}

      <div style={styles.mainContent}>

        {/* HERO SECTION */}

        <div style={styles.heroSection}>

          {/* LEFT CONTENT */}

          <div style={styles.heroText}>

            <h1 style={styles.heroHeading}>
              Employee Management System
            </h1>

            <p style={styles.heroParagraph}>

              Manage your employees
              professionally with a
              modern dashboard system.
              Track employee records,
              maintain department data,
              manage employee details,
              and improve workflow
              efficiently using this
              secure full-stack Employee
              Management System built
              with React, FastAPI,
              SQLAlchemy, and MS SQL
              Server.

            </p>

          </div>

          {/* RIGHT IMAGE */}

          <img
            src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d"
            alt="Employee Management"
            style={styles.heroImage}
          />

        </div>

        {/* DASHBOARD CARDS */}

        <div style={styles.cardsContainer}>

          {/* TOTAL EMPLOYEES */}

          <div style={styles.card}>

            <FaUsers
              style={styles.cardIcon}
            />

            <h2 style={styles.cardTitle}>
              Total Users
            </h2>

            <p style={styles.cardValue}>
              {stats.total_users}
            </p>

          </div>

          {/* NEW EMPLOYEES */}

          <div style={styles.card}>

            <FaUserPlus
              style={styles.cardIcon}
            />

            <h2 style={styles.cardTitle}>
              Total Employees
            </h2>

            <p style={styles.cardValue}>
              {stats.total_employees}
            </p>

          </div>

        </div>

      </div>

    </div>
  );
}

const fetchStats =
  async () => {

    try {

      const response =
        await API.get(
          "/dashboard-stats"
        );

      setStats(
        response.data
      );

    } catch (error) {

      console.log(error);
    }
  };

useEffect(() => {

  fetchStats();

}, []);


// =========================
// STYLES
// =========================

const styles = {

  container: {
    display: "flex",
    minHeight: "100vh",
    backgroundColor: "#11283e"
  },

  // =========================
  // SIDEBAR
  // =========================

  sidebar: {
    width: "250px",
    backgroundColor: "#0f172a",
    padding: "30px 20px",
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between"
  },

  logo: {
    color: "white",
    textAlign: "center",
    marginBottom: "40px"
  },

  menu: {
    display: "flex",
    flexDirection: "column",
    gap: "15px"
  },

  menuButton: {
    padding: "14px",
    backgroundColor: "#1e293b",
    color: "white",
    border: "none",
    borderRadius: "10px",
    cursor: "pointer",
    fontWeight: "600",
    fontSize: "15px"
  },

  logoutButton: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "10px",
    padding: "14px",
    backgroundColor: "#ef4444",
    color: "white",
    border: "none",
    borderRadius: "10px",
    cursor: "pointer",
    fontWeight: "600",
    fontSize: "15px"
  },

  // =========================
  // MAIN CONTENT
  // =========================

  mainContent: {
    flex: 1,
    padding: "30px"
  },

  // =========================
  // HERO SECTION
  // =========================

  heroSection: {
    backgroundColor: "white",
    borderRadius: "18px",
    padding: "35px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: "30px",
    boxShadow:
      "0px 4px 12px rgba(0,0,0,0.08)",
    marginBottom: "30px"
  },

  heroText: {
    flex: 1
  },

  heroHeading: {
    fontSize: "36px",
    marginBottom: "20px",
    color: "#0f172a"
  },

  heroParagraph: {
    fontSize: "17px",
    lineHeight: "1.8",
    color: "#475569"
  },

  heroImage: {
    width: "420px",
    height: "260px",
    objectFit: "cover",
    borderRadius: "18px"
  },

  // =========================
  // CARDS
  // =========================

  cardsContainer: {
    display: "grid",
    gridTemplateColumns:
      "repeat(auto-fit, minmax(250px, 1fr))",
    gap: "25px"
  },

  card: {
  backgroundColor: "white",
  padding: "30px",
  borderRadius: "18px",
  boxShadow:
    "0px 4px 12px rgba(0,0,0,0.08)",
  textAlign: "center",
  transition: "0.3s"
  },

  cardIcon: {
  fontSize: "42px",
  color: "#2563eb",
  marginBottom: "15px"
  },

  cardTitle: {
  marginBottom: "10px",
  color: "#0f172a",
  fontSize: "24px",
  fontWeight: "600"
  },

  cardValue: {
  fontSize: "42px",
  fontWeight: "700",
  color: "#2563eb"
  },
};

export default Dashboard;

import API from "../services/api";