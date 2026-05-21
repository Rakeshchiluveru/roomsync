import { useState } from "react";

import Sidebar
from "../components/Sidebar";

import Expenses
from "./Expenses";

import Tasks
from "./Tasks";

import Approvals
from "./Approvals";

import RoomDetails
from "./RoomDetails";
import ProfileUpload
from "../components/ProfileUpload";
import Notifications
from "./Notifications";
import Bills from "./Bills";
import PopupNotification
from "../components/PopupNotification";
import Chat from "./Chat";
function AdminDashboard({

  logout,
  user

}) {

  const [activePage,
    setActivePage] =
    useState("room");

  return (

    <div className="dashboard">

      {/* Sidebar */}

      <Sidebar />
<PopupNotification
user={user}
/>
      {/* Main Content */}

      <div className="main-content">

        {/* Header */}

        <div className="topbar">

          <h1>
            Admin Dashboard
          </h1>

          <button
            className="logout-btn"

            onClick={logout}
          >

            Logout

          </button>

        </div>

        {/* Navigation */}

        <div
          style={{

            marginBottom: "20px",

            display: "flex",

            gap: "10px",

            flexWrap: "wrap"

          }}
        >

          <button
            onClick={() =>
            setActivePage(
              "room"
            )
            }
          >

            Room Details

          </button>
          <button
onClick={() =>
setActivePage("bills")
}
>

Bills

</button>

          <button
            onClick={() =>
            setActivePage(
              "expenses"
            )
            }
          >

            Expenses

          </button>

          <button
            onClick={() =>
            setActivePage(
              "tasks"
            )
            }
          >

            Tasks

          </button>

          <button
            onClick={() =>
            setActivePage(
              "approvals"
            )
            }
          >

            Approvals

          </button>

          <button
            onClick={() =>
            setActivePage(
              "notifications"
            )
            }
          >

            Notifications

          </button>
<ProfileUpload
user={user}
/>
<button
onClick={() =>
setActivePage("chat")
}
>

Chat

</button>
        </div>

        {/* Pages */}

        {

        activePage ===
        "room"

        &&

        <RoomDetails
          user={user}
        />

        }

        {

        activePage ===
        "expenses"

        &&

        <Expenses />

        }

        {

        activePage ===
        "tasks"

        &&

        <Tasks />

        }

        {

        activePage ===
        "approvals"

        &&

        <Approvals
          user={user}
        />

        }

        {

        activePage ===
        "notifications"

        &&

        <Notifications
          user={user}
        />

        }
{
activePage ===
"bills"

&&

<Bills
user={user}
/>
}
{
activePage === "chat"

&&

<Chat
user={user}
/>
}
      </div>

    </div>
  );
}

export default AdminDashboard;