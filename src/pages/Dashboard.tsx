import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from "recharts";
import { Users, Target, BookOpen, CheckCircle, XCircle } from "lucide-react";
import { useAttendance } from "@/hooks/useAttendance";

const Dashboard = () => {
  const { attendance } = useAttendance();
  
  const percentage = attendance.totalClasses > 0 
    ? Math.round((attendance.presentClasses / attendance.totalClasses) * 100) 
    : 0;

  const canMiss = Math.floor((attendance.presentClasses - 0.75 * attendance.totalClasses) / 0.75);

  const pieData = [
    { name: "Present", value: attendance.presentClasses, color: "hsl(150, 60%, 65%)" },
    { name: "Absent", value: attendance.absentClasses, color: "hsl(0, 84%, 60%)" },
  ];

  const stats = [
    { 
      title: "Current Attendance", 
      value: `${percentage}%`, 
      icon: Users,
      gradient: "bg-gradient-primary"
    },
    { 
      title: "Target", 
      value: `${attendance.targetPercentage}%`, 
      icon: Target,
      gradient: "bg-gradient-accent"
    },
    { 
      title: "Total Classes", 
      value: attendance.totalClasses, 
      icon: BookOpen,
      gradient: "bg-secondary text-secondary-foreground"
    },
    { 
      title: "Present", 
      value: attendance.presentClasses, 
      icon: CheckCircle,
      gradient: "bg-accent text-accent-foreground"
    },
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-8">Dashboard</h1>

      {/* Stats Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => (
          <Card key={index} className="shadow-soft hover:shadow-medium transition-all">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">{stat.title}</p>
                  <p className="text-3xl font-bold">{stat.value}</p>
                </div>
                <div className={`w-12 h-12 rounded-lg ${stat.gradient} flex items-center justify-center`}>
                  <stat.icon className="w-6 h-6" />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Alert */}
      {canMiss > 0 && (
        <Alert className="mb-8 bg-accent/10 border-accent">
          <AlertDescription className="text-accent-foreground">
            🎉 You can safely miss {canMiss} more {canMiss === 1 ? 'class' : 'classes'} and stay above your target!
          </AlertDescription>
        </Alert>
      )}

      {percentage < attendance.targetPercentage && (
        <Alert className="mb-8 bg-destructive/10 border-destructive">
          <AlertDescription className="text-destructive">
            ⚠️ Your attendance is below the target. Attend more classes to reach {attendance.targetPercentage}%
          </AlertDescription>
        </Alert>
      )}

      {/* Pie Chart */}
      <Card className="shadow-soft">
        <CardHeader>
          <CardTitle>Attendance Distribution</CardTitle>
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
  );
};

export default Dashboard;
