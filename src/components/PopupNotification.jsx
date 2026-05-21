import { useEffect,
useState } from "react";

import axios from "axios";

function PopupNotification({

  user

}) {

  const [notification,
    setNotification] =
    useState(null);

  const [show,
    setShow] =
    useState(false);

  // ==========================
  // FETCH LATEST NOTIFICATION
  // ==========================

  const fetchNotification =
  async () => {

    try {

      const response =
      await axios.get(

`http://localhost:5000/notifications/${user.roomId}`

      );

      if (
        response.data.length > 0
      ) {

        setNotification(
          response.data[0]
        );

        setShow(true);

        // Auto Hide

        setTimeout(() => {

          setShow(false);

        }, 5000);

      }

    }

    catch (error) {

      console.log(error);

    }

  };

  useEffect(() => {

    fetchNotification();

  }, []);

  if (!show || !notification) {

    return null;

  }

  return (

    <div
      className="popup-notification"
    >

      <h3>
        🔔 Notification
      </h3>

      <p>
        {notification.message}
      </p>

    </div>
  );
}

export default PopupNotification;