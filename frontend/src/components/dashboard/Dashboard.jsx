import React, { useState } from "react";
import "../../styles/Dashboard.css";
import ManageData from "./ManageData";
import AddTeams from "./AddTeams";
import AddQuizQuestions from "./AddQuizQuestions";
import AddQuizRound from "./AddQuizRound";
import AddRoles from "./AddRoles";
import Settings from "./Settings";
import ManageQuestions from "./ManageQuestions";

const Dashboard = () => {
  const [active, setActive] = useState("Dashboard");

  const renderContent = () => {
    switch (active) {
      case "Dashboard":
        return <ManageData />;
      case "Teams":
        return <AddTeams />;
      case "Questions":
        return <AddQuizQuestions />;
      case "ManageQuestions":
        return <ManageQuestions />;
      case "Quiz":
        return <AddQuizRound />;
      case "Roles":
        return <AddRoles />;
      case "Settings":
        return <Settings />;
      default:
        return <p>Select an option</p>;
    }
  };

  return (
    <>
      <div className="main-dash-container">
        <div className="dash-content">
          <div className="side-menu">
            <h2 className="heading">ADMIN</h2>
            <ul>
              {[
                "Dashboard",
                "Teams",
                "Quiz",
                "Questions",
                "ManageQuestions",
                "Roles",
                "Settings",
              ].map((item) => (
                <li
                  key={item}
                  className={active === item ? "active" : ""}
                  onClick={() => setActive(item)}
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="side-menu-content">{renderContent()}</div>
        </div>
      </div>
    </>
  );
};

export default Dashboard;
