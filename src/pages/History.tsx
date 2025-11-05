import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { useAttendance } from "@/hooks/useAttendance";
import { Download, TrendingUp, TrendingDown } from "lucide-react";
import { toast } from "sonner";

const History = () => {
  const { history, attendance } = useAttendance();

  const exportReport = () => {
    const csvContent = [
      ["Date", "Total Classes", "Present", "Absent", "Percentage"],
      ...history.map(entry => [
        entry.date,
        entry.total,
        entry.present,
        entry.absent,
        `${Math.round((entry.present / entry.total) * 100)}%`
      ])
    ].map(row => row.join(",")).join("\n");

    const blob = new Blob([csvContent], { type: "text/csv" });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `attendance-history-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    
    toast.success("Report exported successfully!");
  };

  // Mock subject performance data
  const subjectPerformance = [
    { name: "Mathematics", percentage: 82, status: "good" },
    { name: "Physics", percentage: 78, status: "good" },
    { name: "Chemistry", percentage: 85, status: "good" },
    { name: "Computer Science", percentage: 76, status: "warning" },
  ];

  const bestSubject = subjectPerformance.reduce((prev, current) => 
    (prev.percentage > current.percentage) ? prev : current
  );

  const lowestSubject = subjectPerformance.reduce((prev, current) => 
    (prev.percentage < current.percentage) ? prev : current
  );

  const averagePercentage = Math.round(
    subjectPerformance.reduce((sum, subject) => sum + subject.percentage, 0) / subjectPerformance.length
  );

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-4xl font-bold">Attendance History</h1>
        <Button onClick={exportReport} className="bg-gradient-primary">
          <Download className="w-4 h-4 mr-2" />
          Export Report
        </Button>
      </div>

      {/* Performance Cards */}
      <div className="grid md:grid-cols-3 gap-6 mb-8">
        <Card className="shadow-soft">
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-accent" />
              Best Performing
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">{bestSubject.name}</p>
            <p className="text-muted-foreground">{bestSubject.percentage}% attendance</p>
          </CardContent>
        </Card>

        <Card className="shadow-soft">
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <TrendingDown className="w-5 h-5 text-destructive" />
              Needs Attention
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">{lowestSubject.name}</p>
            <p className="text-muted-foreground">{lowestSubject.percentage}% attendance</p>
          </CardContent>
        </Card>

        <Card className="shadow-soft">
          <CardHeader>
            <CardTitle className="text-lg">Average Trend</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">{averagePercentage}%</p>
            <p className="text-muted-foreground">Across all subjects</p>
          </CardContent>
        </Card>
      </div>

      {/* History Table */}
      <Card className="shadow-soft">
        <CardHeader>
          <CardTitle>Attendance Records</CardTitle>
        </CardHeader>
        <CardContent>
          {history.length > 0 ? (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Date</TableHead>
                    <TableHead>Total Classes</TableHead>
                    <TableHead>Present</TableHead>
                    <TableHead>Absent</TableHead>
                    <TableHead>Percentage</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {history.map((entry, index) => {
                    const percentage = Math.round((entry.present / entry.total) * 100);
                    return (
                      <TableRow key={index}>
                        <TableCell className="font-medium">{entry.date}</TableCell>
                        <TableCell>{entry.total}</TableCell>
                        <TableCell className="text-accent">{entry.present}</TableCell>
                        <TableCell className="text-destructive">{entry.absent}</TableCell>
                        <TableCell>
                          <span className={`font-semibold ${
                            percentage >= 75 ? 'text-accent' : 'text-destructive'
                          }`}>
                            {percentage}%
                          </span>
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </div>
          ) : (
            <div className="text-center py-12 text-muted-foreground">
              <p>No history records yet.</p>
              <p className="text-sm mt-2">Start recording attendance to see your history here.</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default History;
