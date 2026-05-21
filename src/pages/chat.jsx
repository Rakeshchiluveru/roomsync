import {

  useEffect,
  useState

} from "react";

import axios from "axios";

import io from "socket.io-client";

const socket = io(

  "http://localhost:5000"

);

function Chat({ user }) {

  const [message,
    setMessage] =
    useState("");

  const [messages,
    setMessages] =
    useState([]);

  // ==========================
  // JOIN ROOM
  // ==========================

  useEffect(() => {

    socket.emit(

      "join_room",

      user.roomId

    );

    fetchMessages();

  }, []);

  // ==========================
  // FETCH OLD MESSAGES
  // ==========================

  const fetchMessages =
  async () => {

    try {

      const response =
      await axios.get(

`http://localhost:5000/messages/${user.roomId}`

      );

      setMessages(
        response.data
      );

    }

    catch (error) {

      console.log(error);

    }

  };

  // ==========================
  // RECEIVE MESSAGE
  // ==========================

  useEffect(() => {

    socket.on(

      "receive_message",

      (data) => {

        setMessages((prev) => [

          ...prev,

          data

        ]);

      }

    );

    return () => {

      socket.off(
        "receive_message"
      );

    };

  }, []);

  // ==========================
  // SEND MESSAGE
  // ==========================

  const sendMessage =
  async () => {

    if (message === "") {

      return;

    }

    const messageData = {

      roomId:
      user.roomId,

      sender:
      user.name,

      message

    };

    socket.emit(

      "send_message",

      messageData

    );

    setMessage("");

  };

  return (

    <div className="chat-container">

      <h1>
        Group Chat
      </h1>

      {/* CHAT BOX */}

      <div className="chat-box">

        {

        messages.map((msg, index) => (

          <div

            key={index}

            className={

msg.sender === user.name

? "my-message"

: "other-message"

            }

          >

            <h4>
              {msg.sender}
            </h4>

            <p>
              {msg.message}
            </p>

          </div>

        ))

        }

      </div>

      {/* INPUT */}

      <div className="chat-input">

        <input

          type="text"

          placeholder="Type Message"

          value={message}

          onChange={(e) =>

          setMessage(
            e.target.value
          )

          }

        />

        <button
          onClick={sendMessage}
        >

          Send

        </button>

      </div>

    </div>
  );
}

export default Chat;