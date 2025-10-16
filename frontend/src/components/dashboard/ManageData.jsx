import React from "react";
import "../../styles/Dashboard.css";

const ManageData = () => {
  // Sample data (replace with real data later)
  const teams = [
    { id: 1, name: "Team Alpha", points: 10 },
    { id: 2, name: "Team Beta", points: 5 },
  ];

  const quizMasters = [
    { id: 1, name: "John Doe", email: "john@example.com" },
    { id: 2, name: "Jane Smith", email: "jane@example.com" },
  ];

  return (
    <>
      <div className="manage-container">
        <h2>QUIZ INFO</h2>
        {/* Teams Table */}
        <div className="data-card">
          <h2>Teams Added</h2>

          {/* Column Headings */}
          <div className="table-headings">
            <span className="heading-index">#</span>
            <span className="heading-name">Name</span>
            <span className="heading-points">Points</span>
          </div>

          {teams.length === 0 ? (
            <p className="no-data">No teams added yet</p>
          ) : (
            <div className="table-wrapper">
              {teams.map((team, idx) => (
                <div className="table-row" key={team.id}>
                  <span className="row-index">{idx + 1}</span>
                  <span className="row-name">{team.name}</span>
                  <span className="row-points">{team.points} pts</span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Quiz Masters Table */}
        <div className="data-card">
          <h2>Quiz Masters</h2>

          {/* Column Headings */}
          <div className="table-headings">
            <span className="heading-index">#</span>
            <span className="heading-name">Name</span>
            <span className="heading-email">Email</span>
          </div>

          {quizMasters.length === 0 ? (
            <p className="no-data">No quiz masters added yet</p>
          ) : (
            <div className="table-wrapper">
              {quizMasters.map((qm, idx) => (
                <div className="table-row" key={qm.id}>
                  <span className="row-index">{idx + 1}</span>
                  <span className="row-name">{qm.name}</span>
                  <span className="row-email">{qm.email}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default ManageData;
