import React from "react";
import "../../styles/Dashboard.css";

const Settings = () => {
  return (
    <>
      <section className="create-quiz-question">
        <h2>Account Settings</h2>

        <form>
          {/* Step 1: User Information */}
          <div className="section-box">
            <h3>1. User Information</h3>

            <label>
              Name:
              <input
                type="text"
                placeholder="Enter your name"
                required
                className="form-input"
              />
            </label>

            <label>
              Email:
              <input
                type="email"
                placeholder="Enter your email"
                required
                className="form-input"
              />
            </label>

            <label>
              Password:
              <input
                type="password"
                placeholder="Change password"
                required
                className="form-input"
              />
            </label>
          </div>

          {/* Step 2: Miscellaneous */}
          <div className="section-box">
            <h3>2. Miscellaneous</h3>

            <label>
              Language:
              <select className="form-select">
                <option value="en">English</option>
                <option value="np">Nepali</option>
              </select>
            </label>

            <button type="button" className="reset-btn">
              Reset to Default
            </button>
          </div>
        </form>
      </section>
    </>
  );
};

export default Settings;
