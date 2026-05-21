import { useState }
from "react";

import axios from "axios";

function Signup({

  setShowSignup

}) {

  const [name, setName] =
  useState("");

  const [email, setEmail] =
  useState("");

  const [password, setPassword] =
  useState("");

  const [role, setRole] =
  useState("member");

  // Signup Function

  const signupUser =
  async () => {

    try {

      const response =
      await axios.post(

        "http://localhost:5000/signup",

        {
          name,
          email,
          password,
          role
        }

      );

      alert(
        response.data.message
      );

      setShowSignup(false);

    }

    catch (error) {

      console.log(error);

      alert(
        error.response.data.message
      );

    }

  };

  return (

    <div className="login-container">

      <div className="login-box">

        <h1>
          Signup
        </h1>

        <input
          type="text"
          placeholder="Name"

          value={name}

          onChange={(e)=>

          setName(
            e.target.value
          )

          }
        />

        <input
          type="email"
          placeholder="Email"

          value={email}

          onChange={(e)=>

          setEmail(
            e.target.value
          )

          }
        />

        <input
          type="password"
          placeholder="Password"

          value={password}

          onChange={(e)=>

          setPassword(
            e.target.value
          )

          }
        />

        <select

          value={role}

          onChange={(e)=>

          setRole(
            e.target.value
          )

          }

        >

          <option value="member">
            Member
          </option>

          <option value="admin">
            Admin
          </option>

        </select>

        <button
          onClick={signupUser}
        >

          Signup

        </button>

        <p
          style={{
            marginTop:"20px",
            cursor:"pointer",
            color:"blue"
          }}

          onClick={()=>

          setShowSignup(false)

          }
        >

          Already have account?
          Login

        </p>

      </div>

    </div>
  );
}

export default Signup;