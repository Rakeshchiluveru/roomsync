import { useState }
from "react";

import axios
from "axios";

function Login({

  setUser

}) {

  const [isSignup,
    setIsSignup] =
    useState(false);

  const [formData,
    setFormData] =
    useState({

      name:"",
      email:"",
      password:"",
      role:"member",

      roomName:"",
      roomId:""

    });

  const handleChange =
  (e) => {

    setFormData({

      ...formData,

      [e.target.name]:
      e.target.value

    });

  };

  // ==========================
  // SIGNUP
  // ==========================

  const signup =
  async () => {

    try {

      const response =
      await axios.post(

        "http://localhost:5000/signup",

        formData

      );

      alert(
        response.data.message
      );

      if (
        response.data.roomId
      ) {

        alert(

`Your Room ID:
${response.data.roomId}`

        );

      }

      setIsSignup(false);

    }

    catch (error) {

      alert(

        error.response.data.message

      );

    }

  };

  // ==========================
  // LOGIN
  // ==========================

  const login =
  async () => {

    try {

      const response =
      await axios.post(

        "http://localhost:5000/login",

        {

          email:
          formData.email,

          password:
          formData.password

        }

      );

      alert(
        response.data.message
      );

      setUser(
        response.data.user
      );

    }

    catch (error) {

      alert(

        error.response.data.message

      );

    }

  };

  return (

    <div className="login-container">

      <div className="login-card">

        <h1>

          RoomSync

        </h1>

        {

        isSignup

        &&

        <input

          type="text"

          name="name"

          placeholder="Enter Name"

          onChange={handleChange}

        />

        }

        <input

          type="email"

          name="email"

          placeholder="Enter Email"

          onChange={handleChange}

        />

        <input

          type="password"

          name="password"

          placeholder="Enter Password"

          onChange={handleChange}

        />

        {

        isSignup

        &&

        <select

          name="role"

          onChange={handleChange}

        >

          <option value="member">

            Member

          </option>

          <option value="admin">

            Admin

          </option>

        </select>

        }

        {

        isSignup

        &&

        formData.role ===
        "admin"

        &&

        <input

          type="text"

          name="roomName"

          placeholder="Room Name"

          onChange={handleChange}

        />

        }

        {

        isSignup

        &&

        formData.role ===
        "member"

        &&

        <input

          type="text"

          name="roomId"

          placeholder="Enter Room ID"

          onChange={handleChange}

        />

        }

        {

        isSignup

        ?

        <button
          onClick={signup}
        >

          Create Account

        </button>

        :

        <button
          onClick={login}
        >

          Login

        </button>

        }

        <button

          onClick={() =>

          setIsSignup(
            !isSignup
          )

          }

        >

          {

          isSignup

          ?

          "Already have account?"

          :

          "Create new account"

          }

        </button>

      </div>

    </div>
  );
}

export default Login;