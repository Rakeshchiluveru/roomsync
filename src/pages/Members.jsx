import { useState, useEffect } from "react";

function Members() {

  // Load Members from localStorage

  const [members, setMembers] = useState(() => {

    const savedMembers =
      localStorage.getItem("members");

    return savedMembers
      ? JSON.parse(savedMembers)
      : [];

  });

  // Form States

  const [name, setName] = useState("");
  const [role, setRole] = useState("");

  // Save Members

  useEffect(() => {

    localStorage.setItem(
      "members",
      JSON.stringify(members)
    );

  }, [members]);

  // Add Member

  const addMember = () => {

    if(name === "" || role === ""){
      alert("Please fill all fields");
      return;
    }

    const newMember = {
      name,
      role
    };

    setMembers([...members, newMember]);

    setName("");
    setRole("");
  };

  // Delete Member

  const deleteMember = (index) => {

    const updatedMembers =
      members.filter((member, i) => i !== index);

    setMembers(updatedMembers);
  };

  return (

    <div className="members">

      <h1>Room Members</h1>

      {/* Form */}

      <div className="member-form">

        <input
          type="text"
          placeholder="Member Name"
          value={name}
          onChange={(e) =>
            setName(e.target.value)
          }
        />

        <input
          type="text"
          placeholder="Role"
          value={role}
          onChange={(e) =>
            setRole(e.target.value)
          }
        />

        <button onClick={addMember}>
          Add Member
        </button>

      </div>

      {/* Member Cards */}

      <div className="member-list">

        {members.map((member, index) => (

          <div
            className="member-card"
            key={index}
          >

            <h2>{member.name}</h2>

            <p>{member.role}</p>

            <button
              className="delete-btn"
              onClick={() =>
                deleteMember(index)
              }
            >
              Remove
            </button>

          </div>

        ))}

      </div>

    </div>
  );
}

export default Members;