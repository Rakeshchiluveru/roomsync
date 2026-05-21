import { useEffect,
useState } from "react";

import axios from "axios";

function Approvals({ user }) {

  const [members,
    setMembers] =
    useState([]);

  // ==========================
  // FETCH PENDING MEMBERS
  // ==========================

  const fetchMembers =
  async () => {

    try {

      const response =
      await axios.get(

`http://localhost:5000/pending-members/${user.roomId}`

      );

      setMembers(
        response.data
      );

    }

    catch (error) {

      console.log(error);

    }

  };

  useEffect(() => {

    fetchMembers();

  }, []);

  // ==========================
  // APPROVE MEMBER
  // ==========================

  const approveMember =
  async (id) => {

    try {

      await axios.put(

`http://localhost:5000/approve-member/${id}`

      );

      alert(
        "Member Approved"
      );

      fetchMembers();

    }

    catch (error) {

      console.log(error);

    }

  };

  return (

    <div className="expenses">

      <h1>
        Pending Members
      </h1>

      {members.length === 0 ? (

        <p>
          No Pending Requests
        </p>

      ) : (

        members.map((member) => (

          <div
            key={member._id}

            className="expense-card"
          >

            <h3>
              {member.name}
            </h3>

            <p>
              {member.email}
            </p>

            <button

              onClick={() =>

              approveMember(
                member._id
              )

              }

            >

              Approve

            </button>

          </div>

        ))

      )}

    </div>
  );
}

export default Approvals;