function Dashboard() {
  return (
    <div className="dashboard">

      <h1>Dashboard</h1>

      <div className="card-container">

        <div className="card">
          <h2>Members</h2>
          <p>5</p>
        </div>

        <div className="card">
          <h2>Room Rent</h2>
          <p>₹10000</p>
        </div>

        <div className="card">
          <h2>Pending Bills</h2>
          <p>₹2500</p>
        </div>

        <div className="card">
          <h2>Expenses</h2>
          <p>₹4500</p>
        </div>

      </div>

    </div>
  );
}

export default Dashboard;