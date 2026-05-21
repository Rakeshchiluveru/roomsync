import { useEffect,
useState } from "react";

import axios from "axios";

function RoomDetails({

  user

}) {

  const [room,
    setRoom] =
    useState(null);

  const [rent,
    setRent] =
    useState("");

  // ==========================
  // FETCH ROOM DETAILS
  // ==========================

  const fetchRoom =
  async () => {

    try {

      const response =
      await axios.get(

`http://localhost:5000/room/${user.roomId}`

      );

      setRoom(
        response.data
      );

      setRent(
        response.data.rent
      );

    }

    catch (error) {

      console.log(error);

    }

  };

  useEffect(() => {

    fetchRoom();

  }, []);

  // ==========================
  // UPDATE RENT
  // ==========================

  const updateRent =
  async () => {

    try {

      await axios.put(

`http://localhost:5000/update-rent/${user.roomId}`,

        {
          rent
        }

      );

      alert(
        "Rent Updated"
      );

      fetchRoom();

    }

    catch (error) {

      console.log(error);

    }

  };

  if (!room) {

    return <h2>
      Loading...
    </h2>;

  }

  return (

    <div className="expenses">

      <h1>
        Room Details
      </h1>

      <div className="summary-box">

        <h2>
          Room Name:
          {room.roomName}
        </h2>

        <h2>
          Room ID:
          {room.roomId}
        </h2>

        <h2>
          Monthly Rent:
          ₹ {room.rent}
        </h2>

      </div>

      {

      user.role ===
      "admin"

      &&

      <div
        className="expense-form"
      >

        <input
          type="number"

          placeholder="Update Rent"

          value={rent}

          onChange={(e)=>

          setRent(
            e.target.value
          )

          }
        />

        <button
          onClick={updateRent}
        >

          Update Rent

        </button>

      </div>

      }

    </div>
  );
}

export default RoomDetails;