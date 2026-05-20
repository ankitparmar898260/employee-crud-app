import { useState } from "react";

import {
  useNavigate,
  Link
} from "react-router-dom";

import API from "../services/api";

function Login() {

  const navigate = useNavigate();

  // =========================
  // CAPTCHA GENERATION
  // =========================

  const [captchaData] = useState(() => {

  const num1 =
    Math.floor(Math.random() * 10);

  const num2 =
    Math.floor(Math.random() * 10);

  return {

    num1,
    num2,
    answer: num1 + num2
  };
});

  // =========================
  // FORM DATA
  // =========================

  const [formData, setFormData] = useState({

    email: "",
    password: ""

  });

  // =========================
  // CAPTCHA INPUT
  // =========================

  const [userCaptcha, setUserCaptcha] =
    useState("");

  // =========================
  // VALIDATION ERRORS
  // =========================

  const [errors, setErrors] =
    useState({});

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
  // VALIDATION
  // =========================

  const validateForm = () => {

    let newErrors = {};

    // EMAIL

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

    // PASSWORD

    if (
      formData.password.length < 6
    ) {

      newErrors.password =
        "Password must contain at least 6 characters";
    }

    // CAPTCHA

    if (
      Number(userCaptcha) !==
        captchaData.answer
    ) {

      newErrors.captcha =
        "Invalid CAPTCHA answer";
    }

    setErrors(newErrors);

    return (
      Object.keys(newErrors).length === 0
    );
  };

  // =========================
  // HANDLE SUBMIT
  // =========================

  const handleSubmit = async (e) => {

    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    try {

      const response =
        await API.post(
          "/login",
          formData
        );

      // SAVE TOKEN

      localStorage.setItem(
        "token",
        response.data.access_token
      );

      alert(
        "Login Successful"
      );

      navigate("/dashboard");

    } catch (error) {

      console.log(error);

      alert(
        error.response?.data?.detail ||
        "Invalid Email or Password"
      );
    }
  };

  return (

    <div style={styles.container}>

      <div style={styles.card}>

        <h1 style={styles.heading}>
          Login
        </h1>

        <form onSubmit={handleSubmit}>

          {/* EMAIL */}

          <input
            type="email"
            name="email"
            placeholder="Email"
            style={styles.input}
            onChange={handleChange}
          />

          {
            errors.email &&
            <p style={styles.error}>
              {errors.email}
            </p>
          }

          {/* PASSWORD */}

          <input
            type="password"
            name="password"
            placeholder="Password"
            style={styles.input}
            onChange={handleChange}
          />

          {
            errors.password &&
            <p style={styles.error}>
              {errors.password}
            </p>
          }

          {/* CAPTCHA */}

          <div style={styles.captchaBox}>

            <p style={styles.captchaText}>

              Solve:

              <strong>
                {" "}
                {captchaData.num1} + {captchaData.num2}
              </strong>

            </p>

            <input
              type="text"
              placeholder="Enter Answer"
              style={styles.input}
              onChange={(e) =>
                setUserCaptcha(
                  e.target.value
                )
              }
            />

            {
              errors.captcha &&
              <p style={styles.error}>
                {errors.captcha}
              </p>
            }

          </div>

          {/* BUTTON */}

          <button
            type="submit"
            style={styles.button}
          >
            Login
          </button>

          <p style={styles.forgotText}>

            <Link
              to="/forgot-password"
              style={styles.link}
            >
              Forgot Password?
            </Link>

          </p>

        </form>

        <p style={styles.signupText}>

          Don't have an account?

          <Link
            to="/signup"
            style={styles.link}
          >
            Signup
          </Link>

        </p>

      </div>

    </div>
  );
}

// =========================
// STYLES
// =========================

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
    boxShadow: "0px 4px 12px rgba(0,0,0,0.08)"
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
    backgroundColor: "#2563eb",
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

  signupText: {

    marginTop: "20px",

    textAlign: "center"

  },

  forgotText: {

    marginTop: "10px",

    textAlign: "center"

  },

  link: {
    marginLeft: "5px",
    color: "#2563eb",
    textDecoration: "none",
    fontWeight: "600"
  },

  captchaBox: {
    marginBottom: "20px"
  },

  captchaText: {
    marginBottom: "10px",
    fontWeight: "600"
  }
};

export default Login;