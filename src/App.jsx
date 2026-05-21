import { useState } from "react";

import Login from "./pages/Login";
import Signup from "./pages/Signup";

import AdminDashboard
from "./pages/AdminDashboard";

import MemberDashboard
from "./pages/MemberDashboard";

function App() {

  const [user, setUser] =
    useState(null);

  const [showSignup,
    setShowSignup] =
    useState(false);

  // Logout Function

  const logout = () => {

    setUser(null);

  };

  // If User Logged In

  if (user) {

    if (user.role === "admin") {

      return (

        <AdminDashboard
          logout={logout}
        />

      );

    }

    else {

      return (

        <MemberDashboard
          logout={logout}
        />

      );

    }

  }

  return (

    <>

      {showSignup ? (

        <Signup
          setShowSignup={
            setShowSignup
          }
        />

      ) : (

        <Login

          setUser={setUser}

          setShowSignup={
            setShowSignup
          }

        />

      )}

    </>

  );
}

export default App;