import {
    PieChart,
    Pie,
    Cell,
    Tooltip,
    ResponsiveContainer,
    Legend,
  } from "recharts";
  
  const COLORS = ["#22c55e", "#ef4444"];
  
  function TaskStatusChart({ completed, pending }) {
    const data = [
      { name: "Completed", value: completed },
      { name: "Pending", value: pending },
    ];
  
    return (
        <div className="bg-white rounded-xl shadow-md p-6 h-105 w-full">
        <h2 className="text-lg font-semibold mb-5">
          Task Status
        </h2>
  
        <ResponsiveContainer width="100%" height="90%">
          <PieChart>
            <Pie
               data={data}
               dataKey="value"
               cx="50%"
               cy="45%"
               outerRadius={90}
               innerRadius={45}
               paddingAngle={4}
               label
            >
              {data.map((entry, index) => (
                <Cell
                  key={index}
                  fill={COLORS[index]}
                />
              ))}
            </Pie>
  
            <Tooltip />
  
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </div>
    );
  }
  
  export default TaskStatusChart;