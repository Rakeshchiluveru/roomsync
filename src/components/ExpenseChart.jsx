import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer
} from "recharts";

function ExpenseChart({ expenses }) {

  return (

    <div className="chart-container">

      <h2>Expense Analytics</h2>

      <ResponsiveContainer
        width="100%"
        height={300}
      >

        <BarChart data={expenses}>

          <XAxis dataKey="name" />

          <YAxis />

          <Tooltip />

          <Bar
            dataKey="amount"
          />

        </BarChart>

      </ResponsiveContainer>

    </div>
  );
}

export default ExpenseChart;