import {
  useEffect,
  useState
} from "react";

import {
  useNavigate
} from "react-router-dom";

import {
  FaEdit,
  FaTrash,
  FaPlus,
  FaUsers
} from "react-icons/fa";

import API from "../services/api";

function Employees() {

  const navigate = useNavigate();

  const [employees, setEmployees] =
    useState([]);

  // =========================
  // FETCH EMPLOYEES
  // =========================

  const fetchEmployees = async () => {

    try {

      const response =
        await API.get("/employees");

      console.log(
        response.data
      );

      setEmployees(
        response.data
      );

    } catch (error) {

      console.log(error);

      alert(
        "Failed to fetch employee"
      );
    }
  };

  // =========================
  // DELETE EMPLOYEE
  // =========================

  const deleteEmployee =
    async (id) => {

      const confirmDelete =
        window.confirm(
          "Are you sure you want to delete this employee?"
        );

      if (!confirmDelete) {
        return;
      }

      try {

        await API.delete(
          `/employees/${id}`
        );

        alert(
          "Employee deleted successfully"
        );

        fetchEmployees();

      } catch (error) {

        console.log(error);

        alert(
          "Failed to delete employee"
        );
      }
    };

  // =========================
  // LOAD DATA
  // =========================

  useEffect(() => {

    fetchEmployees();

  }, []);

  return (

    <div style={styles.container}>

      {/* HEADER */}

      <div style={styles.header}>

        <div style={styles.titleContainer}>

          <FaUsers
            style={styles.icon}
          />

          <h1 style={styles.heading}>
            Employees
          </h1>

        </div>

        {/* ADD BUTTON */}

        <button
          style={styles.addButton}
          onClick={() =>
            navigate("/add-employee")
          }
        >

          <FaPlus />

          Add Employee

        </button>

      </div>

      {/* TABLE */}

      <div style={styles.tableContainer}>

        <table style={styles.table}>

          <thead>

            <tr>

              <th style={styles.th}>
                ID
              </th>

              <th style={styles.th}>
                Name
              </th>

              <th style={styles.th}>
                Email
              </th>

              <th style={styles.th}>
                Mobile
              </th>

              <th style={styles.th}>
                Department
              </th>

              <th style={styles.th}>
                Designation
              </th>

              <th style={styles.th}>
                Salary
              </th>

              <th style={styles.th}>
                Status
              </th>

              <th style={styles.th}>
                Actions
              </th>

            </tr>

          </thead>

          <tbody>

            {
              employees.length > 0 ? (

                employees.map(
                  (employee) => (

                  <tr
                    key={employee.id}
                    style={styles.tr}
                  >

                    {/* ID */}

                    <td style={styles.td}>
                      {employee.id}
                    </td>

                    {/* NAME */}

                    <td style={styles.td}>
                      {employee.name}
                    </td>

                    {/* EMAIL */}

                    <td style={styles.td}>
                      {employee.email}
                    </td>

                    {/* MOBILE */}

                    <td style={styles.td}>
                      {employee.mobile}
                    </td>

                    {/* DEPARTMENT */}

                    <td style={styles.td}>
                      {employee.department}
                    </td>

                    {/* DESIGNATION */}

                    <td style={styles.td}>
                      {employee.designation}
                    </td>

                    {/* SALARY */}

                    <td style={styles.td}>
                      ₹{employee.salary}
                    </td>

                    {/* STATUS */}

                    <td style={styles.td}>

                      <span
                        style={{
                          ...styles.status,

                          backgroundColor:
                            employee.status ===
                            "Active"
                              ? "#dcfce7"
                              : "#fee2e2",

                          color:
                            employee.status ===
                            "Active"
                              ? "#166534"
                              : "#991b1b"
                        }}
                      >

                        {employee.status}

                      </span>

                    </td>

                    {/* ACTIONS */}

                    <td style={styles.td}>

                      <div style={styles.actions}>

                        {/* EDIT */}

                        <button
                          style={
                            styles.editButton
                          }
                          onClick={() =>
                            navigate(
                              `/edit-employee/${employee.id}`
                            )
                          }
                        >

                          <FaEdit />

                        </button>

                        {/* DELETE */}

                        <button
                          style={
                            styles.deleteButton
                          }
                          onClick={() =>
                            deleteEmployee(
                              employee.id
                            )
                          }
                        >

                          <FaTrash />

                        </button>

                      </div>

                    </td>

                  </tr>
                ))

              ) : (

                <tr>

                  <td
                    colSpan="9"
                    style={styles.noData}
                  >

                    No employees found

                  </td>

                </tr>
              )
            }

          </tbody>

        </table>

      </div>

    </div>
  );
}

// =========================
// STYLES
// =========================

const styles = {

  container: {
    padding: "30px",
    backgroundColor: "#f1f5f9",
    minHeight: "100vh"
  },

  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "25px"
  },

  titleContainer: {
    display: "flex",
    alignItems: "center",
    gap: "12px"
  },

  icon: {
    fontSize: "28px",
    color: "#2563eb"
  },

  heading: {
    color: "#0f172a"
  },

  addButton: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    backgroundColor: "#2563eb",
    color: "white",
    border: "none",
    padding: "12px 20px",
    borderRadius: "10px",
    cursor: "pointer",
    fontWeight: "600",
    fontSize: "15px"
  },

  tableContainer: {
    backgroundColor: "white",
    borderRadius: "16px",
    overflow: "hidden",
    boxShadow:
      "0px 4px 12px rgba(0,0,0,0.08)"
  },

  table: {
    width: "100%",
    borderCollapse: "collapse"
  },

  th: {
    backgroundColor: "#f8fafc",
    padding: "18px",
    textAlign: "left",
    borderBottom: "1px solid #e2e8f0",
    color: "#334155"
  },

  tr: {
    borderBottom:
      "1px solid #e2e8f0"
  },

  td: {
    padding: "18px",
    color: "#334155"
  },

  status: {
    padding: "8px 14px",
    borderRadius: "20px",
    fontSize: "14px",
    fontWeight: "600"
  },

  actions: {
    display: "flex",
    gap: "10px"
  },

  editButton: {
    backgroundColor: "#2563eb",
    color: "white",
    border: "none",
    padding: "10px",
    borderRadius: "8px",
    cursor: "pointer"
  },

  deleteButton: {
    backgroundColor: "#ef4444",
    color: "white",
    border: "none",
    padding: "10px",
    borderRadius: "8px",
    cursor: "pointer"
  },

  noData: {
    textAlign: "center",
    padding: "30px",
    color: "#64748b"
  }
};

export default Employees;