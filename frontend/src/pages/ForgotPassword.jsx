import { useState } from "react";

import { useNavigate, Link } from "react-router-dom";

import API from "../services/api";

function ForgotPassword() {

  const navigate = useNavigate();

  const [formData, setFormData] =
    useState({

      email: ""

    });

  const [errors, setErrors] =
    useState({});

  const [message, setMessage] =
    useState("");

  const [step, setStep] =
    useState(1);

  // =========================
  // HANDLE CHANGE
  // =========================

  const handleChange = (e) => {

    setFormData({

      ...formData,

      [e.target.name]:
        e.target.value

    });
  };

  // =========================
  // HANDLE SUBMIT - STEP 1: REQUEST TOKEN
  // =========================

  const handleSubmit = async (e) => {

    e.preventDefault();

    let newErrors = {};

    const emailRegex =
      /^\S+@\S+\.\S+$/;

    if (
      !emailRegex.test(
        formData.email
      )
    ) {

      newErrors.email =
        "Invalid email format";
    }

    if (

      Object.keys(newErrors).length > 0
    ) {

      setErrors(newErrors);

      return;
    }

    try {

      const response =
        await API.post(
          "/forgot-password",
          formData
        );

      setMessage(

        response.data.message +

        ". Reset token: " +

        response.data.reset_token
      );

      setStep(2);

    } catch (error) {

      console.log(error);

      alert(

        error.response?.data?.detail ||
        "Something went wrong"
      );
    }
  };

  // =========================
  // HANDLE RESET - STEP 2: RESET PASSWORD
  // =========================

  const handleReset = async (e) => {

    e.preventDefault();

    let newErrors = {};

    const emailRegex =
      /^\S+@\S+\.\S+$/;

    if (
      !emailRegex.test(
        formData.email
      )
    ) {

      newErrors.email =
        "Invalid email format";
    }

    if (
      formData.new_password.length < 6
    ) {

      newErrors.new_password =
        "Password must contain at least 6 characters";
    }

    if (

      Object.keys(newErrors).length > 0
    ) {

      setErrors(newErrors);

      return;
    }

    try {

      const response =
        await API.post(
          "/reset-password",
          {

            token: formData.reset_token,

            new_password:
              formData.new_password

          }
        );

      alert(

        response.data.message
      );

      navigate("/");

    } catch (error) {

      console.log(error);

      alert(

        error.response?.data?.detail ||
        "Something went wrong"
      );
    }
  };

  return (

    <div style={styles.container}>

      <div style={styles.card}>

        <h1 style={styles.heading}>

          {step === 1
            ? "Forgot Password"
            : "Reset Password"}

        </h1>

        {step === 1 ? (

          <form
            onSubmit={handleSubmit}
          >

            <input

              type="email"

              name="email"

              placeholder="Email"

              style={styles.input}

              onChange={handleChange}

              value={formData.email}

            />

            {

              errors.email &&

              <p style={styles.error}>

                {errors.email}

              </p>

            }

            <button

              type="submit"

              style={styles.button}

            >

              Send Reset Token

            </button>

          </form>

        ) : (

          <form
            onSubmit={handleReset}
          >

            <input

              type="text"

              name="reset_token"

              placeholder="Reset Token"

              style={styles.input}

              onChange={handleChange}

              value={formData.reset_token || ""}

            />

            {

              errors.reset_token &&

              <p style={styles.error}>

                {errors.reset_token}

              </p>

            }

            <input

              type="password"

              name="new_password"

              placeholder="New Password"

              style={styles.input}

              onChange={handleChange}

            />

            {

              errors.new_password &&

              <p style={styles.error}>

                {errors.new_password}

              </p>

            }

            <button

              type="submit"

              style={styles.button}

            >

              Reset Password

            </button>

          </form>

        )}

        <p style={styles.loginText}>

          <Link

            to="/"

            style={styles.link}

          >

            Back to Login

          </Link>

        </p>

      </div>

    </div>
  );
}

const styles = {

  container: {

    display: "flex",

    justifyContent: "center",

    alignItems: "center",

    minHeight: "100vh",

    backgroundColor: "#f1f5f9",

    padding: "20px"

  },

  card: {

    width: "420px",

    backgroundColor: "white",

    padding: "35px",

    borderRadius: "14px",

    boxShadow:
      "0px 4px 12px rgba(0,0,0,0.08)"

  },

  heading: {

    textAlign: "center",

    marginBottom: "25px",

    color: "#0f172a"

  },

  input: {

    width: "100%",

    padding: "14px",

    marginBottom: "10px",

    borderRadius: "8px",

    border: "1px solid #cbd5e1",

    fontSize: "15px",

    outline: "none"

  },

  button: {

    width: "100%",

    padding: "14px",

    backgroundColor:
      "#2563eb",

    color: "white",

    border: "none",

    borderRadius: "8px",

    fontSize: "16px",

    fontWeight: "600",

    cursor: "pointer"

  },

  error: {

    color: "#dc2626",

    marginBottom: "12px",

    fontSize: "14px"

  },

  loginText: {

    marginTop: "20px",

    textAlign: "center"

  },

  link: {

    marginLeft: "5px",

    color: "#2563eb",

    textDecoration: "none",

    fontWeight: "600"

  }

};

export default ForgotPassword;
