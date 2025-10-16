import React from "react";
import "../../styles/Dashboard.css";
import { FaPlus } from "react-icons/fa";
import { MdDelete } from "react-icons/md";

const AddTeams = () => {
  const teamList = [
    { name: "Team Alpha", points: 10 },
    { name: "Team Beta", points: 5 },
  ];

  return (
    <>
      <section className="team-container">
        <h2 className="team-heading">Team Manager</h2>

        {/* Input + Add Button */}
        <div className="team-name-section">
          <h3 className="team-name-title">Enter the Team Name:</h3>
          <label>
            <div className="team-form">
              <input
                type="text"
                placeholder="Enter team name"
                className="team-input"
              />
              <button className="team-add-btn">
                Add <FaPlus />
              </button>
            </div>
          </label>
        </div>

        {/* Team List */}
        <div className="team-list-section">
          <h4 className="team-list-title">Teams you added:</h4>
          <ul className="team-list">
            {teamList.map((team, index) => {
              return (
                <li className="team-item" key={index}>
                  {team.name} <span>({team.points} pts)</span>
                  <button className="team-remove-btn">
                    <MdDelete />
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        <button className="team-next-btn">Next</button>
      </section>
    </>
  );
};

export default AddTeams;
