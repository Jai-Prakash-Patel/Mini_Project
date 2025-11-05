import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { useAttendance } from "@/hooks/useAttendance";

const Graphs = () => {
  const { attendance, history } = useAttendance();

  // Trend data from history
  const trendData = history.map((entry, index) => ({
    day: `Day ${index + 1}`,
    percentage: Math.round((entry.present / entry.total) * 100),
  }));

  // Subject-wise data (mock data for demo)
  const subjectData = [
    { subject: "Mathematics", percentage: 82, present: 41, total: 50 },
    { subject: "Physics", percentage: 78, present: 39, total: 50 },
    { subject: "Chemistry", percentage: 85, present: 42, total: 49 },
    { subject: "English", percentage: 90, present: 45, total: 50 },
    { subject: "Computer Science", percentage: 76, present: 38, total: 50 },
  ];

  // Pie chart data
  const pieData = [
    { name: "Present", value: attendance.presentClasses, color: "hsl(150, 60%, 65%)" },
    { name: "Absent", value: attendance.absentClasses, color: "hsl(0, 84%, 60%)" },
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-8">Attendance Graphs</h1>

      <div className="space-y-8">
        {/* Line Chart - Trend */}
        <Card className="shadow-soft">
          <CardHeader>
            <CardTitle>Attendance Trend Over Time</CardTitle>
          </CardHeader>
          <CardContent>
            {trendData.length > 0 ? (
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={trendData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="day" stroke="hsl(var(--muted-foreground))" />
                  <YAxis stroke="hsl(var(--muted-foreground))" />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: "hsl(var(--card))", 
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "0.5rem"
                    }} 
                  />
                  <Legend />
                  <Line 
                    type="monotone" 
                    dataKey="percentage" 
                    stroke="hsl(var(--primary))" 
                    strokeWidth={3}
                    dot={{ fill: "hsl(var(--primary))", r: 5 }}
                    name="Attendance %"
                  />
                </LineChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-[300px] flex items-center justify-center text-muted-foreground">
                No trend data available. Record attendance to see trends.
              </div>
            )}
          </CardContent>
        </Card>

        {/* Bar Chart - Subject wise */}
        <Card className="shadow-soft">
          <CardHeader>
            <CardTitle>Subject-wise Attendance</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={subjectData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="subject" stroke="hsl(var(--muted-foreground))" />
                <YAxis stroke="hsl(var(--muted-foreground))" />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: "hsl(var(--card))", 
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "0.5rem"
                  }} 
                />
                <Legend />
                <Bar 
                  dataKey="percentage" 
                  fill="hsl(var(--primary))" 
                  radius={[8, 8, 0, 0]}
                  name="Attendance %"
                />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Pie Chart - Distribution */}
        <Card className="shadow-soft">
          <CardHeader>
            <CardTitle>Overall Attendance Distribution</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Graphs;
