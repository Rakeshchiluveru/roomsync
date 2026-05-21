import { useEffect, useState } from "react";

function RentReminder() {

  const [showReminder, setShowReminder] =
    useState(false);

  useEffect(() => {

    const today = new Date();

    const currentDate =
      today.getDate();

    // Show reminder between 8th and 10th

    if (
      currentDate >= 8 &&
      currentDate <= 10
    ) {

      setShowReminder(true);

      // Auto close after 5 seconds

      setTimeout(() => {

        setShowReminder(false);

      }, 5000);

    }

  }, []);

  return (

    <>
    
      {showReminder && (

        <div className="reminder-popup">

          <h2>
            ⚠️ Rent Reminder
          </h2>

          <p>
            Please pay your room rent
            before 10th.
          </p>

        </div>

      )}

    </>
  );
}

export default RentReminder;