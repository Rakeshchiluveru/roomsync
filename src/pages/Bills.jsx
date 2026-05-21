import { useEffect,
useState } from "react";

import axios from "axios";

function Bills({ user }) {

  const [file,
    setFile] =
    useState(null);

  const [bills,
    setBills] =
    useState([]);

  // ==========================
  // FETCH BILLS
  // ==========================

  const fetchBills =
  async () => {

    try {

      const response =
      await axios.get(

`http://localhost:5000/bills/${user.roomId}`

      );

      setBills(
        response.data
      );

    }

    catch (error) {

      console.log(error);

    }

  };

  useEffect(() => {

    fetchBills();

  }, []);

  // ==========================
  // UPLOAD BILL
  // ==========================

  const uploadBill =
  async () => {

    if (!file) {

      alert("Select File");

      return;

    }

    const formData =
    new FormData();

    formData.append(
      "bill",
      file
    );

    formData.append(
      "roomId",
      user.roomId
    );

    formData.append(
      "uploadedBy",
      user.name
    );

    try {

      await axios.post(

        "http://localhost:5000/upload-bill",

        formData

      );

      alert(
        "Bill Uploaded"
      );

      fetchBills();

    }

    catch (error) {

      console.log(error);

    }

  };

  return (

    <div className="expenses">

      <h1>
        Bills Upload
      </h1>

      {/* Upload Section */}

      <div
        className="expense-form"
      >

        <input

          type="file"

          onChange={(e) =>
          setFile(
            e.target.files[0]
          )
          }

        />

        <button
          onClick={uploadBill}
        >

          Upload Bill

        </button>

      </div>

      {/* Bills List */}

      <div>

        {

        bills.length === 0

        ?

        <p>
          No Bills Uploaded
        </p>

        :

        bills.map((bill) => (

          <div

            key={bill._id}

            className="expense-card"

          >

            <h3>
              Uploaded By:
              {bill.uploadedBy}
            </h3>

            <p>
              File:
              {bill.fileName}
            </p>

            <a

              href={`http://localhost:5000/${bill.filePath}`}

              target="_blank"

            >

              View File

            </a>

          </div>

        ))

        }

      </div>

    </div>
  );
}

export default Bills;