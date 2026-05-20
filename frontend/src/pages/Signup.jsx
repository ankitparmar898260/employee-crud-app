import { useState } from "react";

import {
  useNavigate,
  Link
} from "react-router-dom";

import API from "../services/api";

function Signup() {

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

    full_name: "",
    email: "",
    mobile: "",
    password: "",
    gender: "",
    dob: ""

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

    // FULL NAME

    if (
      !formData.full_name.trim()
    ) {

      newErrors.full_name =
        "Full name is required";
    }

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

    // MOBILE

    const mobileRegex =
      /^[6-9]\d{9}$/;

    if (
      !mobileRegex.test(
        formData.mobile
      )
    ) {

      newErrors.mobile =
        "Mobile must start from 6-9 and contain exactly 10 digits";
    }

    // PASSWORD

    if (
      formData.password.length < 6
    ) {

      newErrors.password =
        "Password must contain at least 6 characters";
    }

    // GENDER

    if (!formData.gender) {

      newErrors.gender =
        "Please select gender";
    }

    // DOB

    if (!formData.dob) {

      newErrors.dob =
        "Date of birth is required";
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
          "/signup",
          formData
        );

      alert(
        response.data.message
      );

      navigate("/");

    } catch (error) {

      console.log(error);

      alert(
        error.response?.data?.detail ||
        "Signup failed"
      );
    }
  };

  return (

    <div style={styles.container}>

      <div style={styles.card}>

        <h1 style={styles.heading}>
          Signup
        </h1>

        <form onSubmit={handleSubmit}>

          <input
            type="text"
            name="full_name"
            placeholder="Full Name"
            style={styles.input}
            onChange={handleChange}
          />

          {
            errors.full_name &&
            <p style={styles.error}>
              {errors.full_name}
            </p>
          }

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

          <input
            type="text"
            name="mobile"
            placeholder="Mobile Number"
            maxLength="10"
            style={styles.input}
            onChange={handleChange}
          />

          {
            errors.mobile &&
            <p style={styles.error}>
              {errors.mobile}
            </p>
          }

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

          <select
            name="gender"
            style={styles.input}
            onChange={handleChange}
          >

            <option value="">
              Select Gender
            </option>

            <option value="Male">
              Male
            </option>

            <option value="Female">
              Female
            </option>

            <option value="Other">
              Other
            </option>

          </select>

          {
            errors.gender &&
            <p style={styles.error}>
              {errors.gender}
            </p>
          }

          <input
            type="date"
            name="dob"
            style={styles.input}
            onChange={handleChange}
          />

          {
            errors.dob &&
            <p style={styles.error}>
              {errors.dob}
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

          <button
            type="submit"
            style={styles.button}
          >
            Signup
          </button>

        </form>

        <p style={styles.loginText}>

          Already have an account?

          <Link
            to="/"
            style={styles.link}
          >
            Login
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
    width: "450px",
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

  loginText: {
    marginTop: "20px",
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

export default Signup;