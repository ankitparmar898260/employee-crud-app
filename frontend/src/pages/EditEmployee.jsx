import { useEffect, useState } from "react";

import {
  useNavigate,
  useParams
} from "react-router-dom";

import API from "../services/api";

function EditEmployee() {

  const navigate = useNavigate();

  const { id } = useParams();

  const [formData, setFormData] = useState({
    employee_id: "",
    name: "",
    email: "",
    mobile: "",
    department: "",
    designation: "",
    salary: "",
    joining_date: "",
    status: "",
    address: "",
    skills: ""
  });

  // FETCH EMPLOYEE DATA

  const fetchEmployee = async () => {

    try {

      const response = await API.get(
        `/employees/${id}`
      );

      setFormData(response.data);

    } catch (error) {

      console.log(error);

      alert("Failed to fetch employee");
    }
  };

  // LOAD DATA

  useEffect(() => {

    fetchEmployee();

  }, []);

  // HANDLE INPUT CHANGE

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // UPDATE EMPLOYEE

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      await API.put(
        `/employees/${id}`,
        formData
      );

      alert("Employee updated successfully");

      navigate("/employees");

    } catch (error) {

      console.log(error);

      alert("Update failed");
    }
  };

  return (

    <div style={styles.container}>

      <div style={styles.card}>

        <h1 style={styles.heading}>
          Edit Employee
        </h1>

        <form onSubmit={handleSubmit}>

          <input
            type="text"
            name="employee_id"
            value={formData.employee_id}
            style={styles.input}
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="name"
            value={formData.name}
            style={styles.input}
            onChange={handleChange}
            required
          />

          <input
            type="email"
            name="email"
            value={formData.email}
            style={styles.input}
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="mobile"
            value={formData.mobile}
            style={styles.input}
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="department"
            value={formData.department}
            style={styles.input}
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="designation"
            value={formData.designation}
            style={styles.input}
            onChange={handleChange}
            required
          />

          <input
            type="number"
            name="salary"
            value={formData.salary}
            style={styles.input}
            onChange={handleChange}
            required
          />

          <input
            type="date"
            name="joining_date"
            value={formData.joining_date}
            style={styles.input}
            onChange={handleChange}
            required
          />

          <select
            name="status"
            value={formData.status}
            style={styles.input}
            onChange={handleChange}
            required
          >
            <option value="Active">
              Active
            </option>

            <option value="Inactive">
              Inactive
            </option>

          </select>

          <textarea
            name="address"
            value={formData.address}
            style={styles.textarea}
            onChange={handleChange}
            required
          />

          <textarea
            name="skills"
            value={formData.skills}
            style={styles.textarea}
            onChange={handleChange}
            required
          />

          <button
            type="submit"
            style={styles.button}
          >
            Update Employee
          </button>

        </form>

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
    backgroundColor: "#f4f6f9",
    padding: "20px"
  },

  card: {
    width: "500px",
    backgroundColor: "white",
    padding: "30px",
    borderRadius: "10px",
    boxShadow: "0px 0px 10px rgba(0,0,0,0.1)"
  },

  heading: {
    textAlign: "center",
    marginBottom: "20px"
  },

  input: {
    width: "100%",
    padding: "12px",
    marginBottom: "15px",
    borderRadius: "5px",
    border: "1px solid #ccc",
    fontSize: "16px"
  },

  textarea: {
    width: "100%",
    padding: "12px",
    marginBottom: "15px",
    borderRadius: "5px",
    border: "1px solid #ccc",
    fontSize: "16px",
    height: "80px"
  },

  button: {
    width: "100%",
    padding: "12px",
    backgroundColor: "#2563eb",
    color: "white",
    border: "none",
    borderRadius: "5px",
    fontSize: "16px",
    cursor: "pointer"
  }
};

export default EditEmployee;