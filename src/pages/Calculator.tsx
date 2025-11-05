import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { useAttendance } from "@/hooks/useAttendance";
import { toast } from "sonner";

const Calculator = () => {
  const { attendance, updateAttendance } = useAttendance();
  const [totalClasses, setTotalClasses] = useState(attendance.totalClasses.toString());
  const [presentClasses, setPresentClasses] = useState(attendance.presentClasses.toString());
  const [target, setTarget] = useState(attendance.targetPercentage.toString());

  const calculate = () => {
    const total = parseInt(totalClasses) || 0;
    const present = parseInt(presentClasses) || 0;
    const targetPercentage = parseInt(target) || 75;

    if (present > total) {
      toast.error("Present classes cannot exceed total classes");
      return;
    }

    const absent = total - present;
    updateAttendance({ 
      totalClasses: total, 
      presentClasses: present, 
      absentClasses: absent,
      targetPercentage 
    });
    
    toast.success("Attendance calculated successfully!");
  };

  const reset = () => {
    setTotalClasses("0");
    setPresentClasses("0");
    setTarget("75");
    updateAttendance({ 
      totalClasses: 0, 
      presentClasses: 0, 
      absentClasses: 0,
      targetPercentage: 75 
    });
    toast.info("Calculator reset");
  };

  const currentPercentage = attendance.totalClasses > 0
    ? Math.round((attendance.presentClasses / attendance.totalClasses) * 100)
    : 0;

  const circumference = 2 * Math.PI * 70;
  const strokeDashoffset = circumference - (currentPercentage / 100) * circumference;

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-8">Attendance Calculator</h1>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Input Card */}
        <Card className="shadow-soft">
          <CardHeader>
            <CardTitle>Enter Your Details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="total">Total Classes</Label>
              <Input
                id="total"
                type="number"
                value={totalClasses}
                onChange={(e) => setTotalClasses(e.target.value)}
                placeholder="Enter total classes"
                min="0"
              />
            </div>

            <div>
              <Label htmlFor="present">Present Classes</Label>
              <Input
                id="present"
                type="number"
                value={presentClasses}
                onChange={(e) => setPresentClasses(e.target.value)}
                placeholder="Enter present classes"
                min="0"
              />
            </div>

            <div>
              <Label htmlFor="target">Target Attendance (%)</Label>
              <Input
                id="target"
                type="number"
                value={target}
                onChange={(e) => setTarget(e.target.value)}
                placeholder="Enter target percentage"
                min="0"
                max="100"
              />
            </div>

            <div className="flex gap-3 pt-4">
              <Button onClick={calculate} className="flex-1 bg-gradient-primary">
                Calculate
              </Button>
              <Button onClick={reset} variant="outline" className="flex-1">
                Reset
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Result Card */}
        <Card className="shadow-soft">
          <CardHeader>
            <CardTitle>Your Attendance</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col items-center justify-center py-8">
            <div className="relative w-48 h-48 mb-6">
              <svg className="transform -rotate-90 w-48 h-48">
                <circle
                  cx="96"
                  cy="96"
                  r="70"
                  stroke="hsl(var(--secondary))"
                  strokeWidth="12"
                  fill="none"
                />
                <circle
                  cx="96"
                  cy="96"
                  r="70"
                  stroke="hsl(var(--primary))"
                  strokeWidth="12"
                  fill="none"
                  strokeDasharray={circumference}
                  strokeDashoffset={strokeDashoffset}
                  strokeLinecap="round"
                  className="transition-all duration-500"
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <p className="text-4xl font-bold">{currentPercentage}%</p>
                  <p className="text-sm text-muted-foreground">Attendance</p>
                </div>
              </div>
            </div>

            <div className="w-full space-y-3">
              <div className="flex justify-between p-3 bg-secondary rounded-lg">
                <span className="text-sm font-medium">Total Classes:</span>
                <span className="text-sm font-bold">{attendance.totalClasses}</span>
              </div>
              <div className="flex justify-between p-3 bg-secondary rounded-lg">
                <span className="text-sm font-medium">Present:</span>
                <span className="text-sm font-bold text-accent">{attendance.presentClasses}</span>
              </div>
              <div className="flex justify-between p-3 bg-secondary rounded-lg">
                <span className="text-sm font-medium">Absent:</span>
                <span className="text-sm font-bold text-destructive">{attendance.absentClasses}</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Calculator;
