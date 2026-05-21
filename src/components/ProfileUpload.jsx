import { useEffect,
useState } from "react";

import axios from "axios";

function ProfileUpload({

  user

}) {

  const [image,
    setImage] =
    useState(null);

  const [profile,
    setProfile] =
    useState(null);

  // ==========================
  // FETCH PROFILE
  // ==========================

  const fetchProfile =
  async () => {

    try {

      const response =
      await axios.get(

`http://localhost:5000/profile/${user._id}`

      );

      setProfile(
        response.data
      );

    }

    catch (error) {

      console.log(error);

    }

  };

  useEffect(() => {

    fetchProfile();

  }, []);

  // ==========================
  // UPLOAD IMAGE
  // ==========================

  const uploadImage =
  async () => {

    if (!image) {

      alert("Select Image");

      return;

    }

    const formData =
    new FormData();

    formData.append(
      "image",
      image
    );

    formData.append(
      "userId",
      user._id
    );

    try {

      await axios.post(

        "http://localhost:5000/upload-profile",

        formData

      );

      alert(
        "Profile Updated"
      );

      fetchProfile();

    }

    catch (error) {

      console.log(error);

    }

  };

  return (

    <div
      className="expense-card"
    >

      <h2>
        Profile Photo
      </h2>

      {

      profile?.image

      &&

      <img

        src={

`http://localhost:5000/${profile.image}`

        }

        alt="profile"

        style={{

          width:"120px",

          height:"120px",

          borderRadius:"50%",

          objectFit:"cover",

          marginBottom:"15px"

        }}

      />

      }

      <input

        type="file"

        onChange={(e) =>
        setImage(
          e.target.files[0]
        )
        }

      />

      <br /><br />

      <button
        onClick={uploadImage}
      >

        Upload Profile

      </button>

    </div>
  );
}

export default ProfileUpload;