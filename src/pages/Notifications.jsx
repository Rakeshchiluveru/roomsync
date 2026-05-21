import { useEffect,
useState } from "react";

import axios from "axios";

function Notifications({

  user

}) {

  const [notifications,
    setNotifications] =
    useState([]);

  // ==========================
  // FETCH NOTIFICATIONS
  // ==========================

  const fetchNotifications =
  async () => {

    try {

      const response =
      await axios.get(

`http://localhost:5000/notifications/${user.roomId}`

      );

      setNotifications(
        response.data
      );

    }

    catch (error) {

      console.log(error);

    }

  };

  useEffect(() => {

    fetchNotifications();

  }, []);

  return (

    <div className="expenses">

      <h1>
        Notifications
      </h1>

      {

      notifications.length === 0

      ?

      <p>
        No Notifications
      </p>

      :

      notifications.map((item) => (

        <div

          key={item._id}

          className="expense-card"

        >

          <h3>
            {item.message}
          </h3>

          <p>

            {

            new Date(
              item.createdAt
            ).toLocaleString()

            }

          </p>

        </div>

      ))

      }

    </div>
  );
}

export default Notifications;