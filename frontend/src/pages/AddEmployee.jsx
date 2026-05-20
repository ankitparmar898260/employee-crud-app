import { useState } from "react";
import { useNavigate } from "react-router-dom";

import API from "../services/api";

function AddEmployee() {

  const navigate = useNavigate();

  // =========================
  // FORM DATA
  // =========================

  const [formData, setFormData] = useState({

    name: "",
    email: "",
    mobile: "",
    dob: "",
    age: "",
    department: "",
    designation: "",
    salary: "",
    joining_date: "",
    status: "",
    address: "",
    skills: ""

  });

  // =========================
  // VALIDATION ERRORS
  // =========================

  const [errors, setErrors] =
    useState({});

  // =========================
  // HANDLE CHANGE
  // =========================

  const handleChange = (e) => {

    const { name, value } =
      e.target;

    setFormData({

      ...formData,

      [name]: value
    });

    // =========================
    // AUTO AGE CALCULATION
    // =========================

    if (name === "dob") {

      const birthDate =
        new Date(value);

      const today =
        new Date();

      let age =
        today.getFullYear() -
        birthDate.getFullYear();

      const monthDifference =
        today.getMonth() -
        birthDate.getMonth();

      if (
        monthDifference < 0 ||
        (
          monthDifference === 0 &&
          today.getDate() <
          birthDate.getDate()
        )
      ) {

        age--;
      }

      setFormData(prev => ({

        ...prev,

        dob: value,

        age: age
      }));
    }
  };

  // =========================
  // VALIDATION
  // =========================

  const validateForm = () => {

    let newErrors = {};

    // NAME

    if (!formData.name.trim()) {

      newErrors.name =
        "Employee name is required";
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

    // AGE

    if (formData.age < 18) {

      newErrors.age =
        "Minimum age must be 18";
    }

    // DEPARTMENT

    if (!formData.department.trim()) {

      newErrors.department =
        "Department is required";
    }

    // DESIGNATION

    if (!formData.designation.trim()) {

      newErrors.designation =
        "Designation is required";
    }

    // SALARY

    if (
      !formData.salary ||
      formData.salary <= 0
    ) {

      newErrors.salary =
        "Enter valid salary";
    }

    // STATUS

    if (!formData.status) {

      newErrors.status =
        "Please select status";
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
          "/employees",
          formData
        );

      alert(
        response.data.message
      );

      navigate("/employees");

    } catch (error) {

      console.log(error);

      alert(
        error.response?.data?.detail ||
        "Failed to add employee"
      );
    }
  };

  return (

    <div style={styles.container}>

      <div style={styles.card}>

        <h1 style={styles.heading}>
          Add Employee
        </h1>

        <form onSubmit={handleSubmit}>

          {/* NAME */}

          <input
            type="text"
            name="name"
            placeholder="Employee Name"
            style={styles.input}
            onChange={handleChange}
          />

          {
            errors.name &&
            <p style={styles.error}>
              {errors.name}
            </p>
          }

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

          {/* MOBILE */}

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

          {/* DOB */}

          <label style={styles.label}>
            Date of Birth
          </label>

          <input
            type="date"
            name="dob"
            style={styles.input}
            onChange={handleChange}
          />

          {/* AGE */}

          <input
            type="text"
            name="age"
            placeholder="Age"
            value={formData.age}
            style={styles.input}
            readOnly
          />

          {
            errors.age &&
            <p style={styles.error}>
              {errors.age}
            </p>
          }

          {/* DEPARTMENT */}

          <input
            type="text"
            name="department"
            placeholder="Department"
            style={styles.input}
            onChange={handleChange}
          />

          {
            errors.department &&
            <p style={styles.error}>
              {errors.department}
            </p>
          }

          {/* DESIGNATION */}

          <input
            type="text"
            name="designation"
            placeholder="Designation"
            style={styles.input}
            onChange={handleChange}
          />

          {
            errors.designation &&
            <p style={styles.error}>
              {errors.designation}
            </p>
          }

          {/* SALARY */}

          <input
            type="number"
            name="salary"
            placeholder="Salary"
            style={styles.input}
            onChange={handleChange}
          />

          {
            errors.salary &&
            <p style={styles.error}>
              {errors.salary}
            </p>
          }

          {/* JOINING DATE */}

          <label style={styles.label}>
            Joining Date
          </label>

          <input
            type="date"
            name="joining_date"
            style={styles.input}
            onChange={handleChange}
          />

          {/* STATUS */}

          <select
            name="status"
            style={styles.input}
            onChange={handleChange}
          >

            <option value="">
              Select Status
            </option>

            <option value="Active">
              Active
            </option>

            <option value="Inactive">
              Inactive
            </option>

          </select>

          {
            errors.status &&
            <p style={styles.error}>
              {errors.status}
            </p>
          }

          {/* ADDRESS */}

          <textarea
            name="address"
            placeholder="Address"
            style={styles.textarea}
            onChange={handleChange}
          />

          {/* SKILLS */}

          <textarea
            name="skills"
            placeholder="Skills"
            style={styles.textarea}
            onChange={handleChange}
          />

          {/* BUTTON */}

          <button
            type="submit"
            style={styles.button}
          >
            Add Employee
          </button>

        </form>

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
    width: "550px",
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

  label: {
    display: "block",
    marginBottom: "6px",
    fontWeight: "600",
    color: "#334155"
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

  textarea: {
    width: "100%",
    padding: "14px",
    marginBottom: "15px",
    borderRadius: "8px",
    border: "1px solid #cbd5e1",
    fontSize: "15px",
    height: "90px",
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
  }
};

export default AddEmployee;