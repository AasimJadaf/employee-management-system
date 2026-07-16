import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    Tooltip,
    ResponsiveContainer,
  } from "recharts";
  
  function AttendanceChart({ present, absent }) {
    const data = [
      {
        name: "Attendance",
        Present: present,
        Absent: absent,
      },
    ];
  
    return (
        <div className="bg-white rounded-xl shadow-md p-6 h-[420px] w-full">
        <h2 className="text-lg font-semibold mb-5">
          Attendance
        </h2>
  
        <ResponsiveContainer width="100%" height="90%">
          <BarChart data={data}>
            <XAxis dataKey="name" />
  
            <YAxis />
  
            <Tooltip />
  
            <Bar
              dataKey="Present"
              fill="#22c55e"
              radius={[8, 8, 0, 0]}
            />
  
            <Bar
              dataKey="Absent"
              fill="#ef4444"
              radius={[8, 8, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    );
  }
  
  export default AttendanceChart;