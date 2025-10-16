import React from "react";
import "../../styles/Dashboard.css";

const AddRoles = () => {
  const [roles, setRoles] = React.useState("qm");

  return (
    <>
      <section className="create-quiz-question">
        <h2>Create Quiz-Master</h2>

        <form>
          {/* Step 1: User Details */}
          <div className="section-box">
            <h3>1. User Details</h3>

            <label>
              Name:
              <input
                type="text"
                placeholder="Enter name"
                required
                className="form-input"
              />
            </label>

            <label>
              Email:
              <input
                type="email"
                placeholder="Enter email"
                required
                className="form-input"
              />
            </label>

            <label>
              Password:
              <input
                type="password"
                placeholder="Enter password"
                required
                className="form-input"
              />
            </label>
          </div>

          {/* Step 2: Role Selection */}
          <div className="section-box">
            <h3>2. Role</h3>

            <label>
              Role:
              <select
                className="form-select"
                value={roles}
                onChange={(e) => setRoles(e.target.value)}
              >
                <option value="qm">Quiz Master</option>
              </select>
            </label>

            <button type="submit" className="primary-btn">
              Create User
            </button>
          </div>
        </form>
      </section>
    </>
  );
};

export default AddRoles;
