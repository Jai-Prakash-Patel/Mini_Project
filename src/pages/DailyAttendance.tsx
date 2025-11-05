import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Slider } from "@/components/ui/slider";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { useAttendance } from "@/hooks/useAttendance";
import { toast } from "sonner";

const DailyAttendance = () => {
  const [classesAttended, setClassesAttended] = useState([5]);
  const { attendance, updateAttendance } = useAttendance();

  const totalDailyClasses = 7;
  const dailyPercentage = Math.round((classesAttended[0] / totalDailyClasses) * 100);
  
  const newTotalClasses = attendance.totalClasses + totalDailyClasses;
  const newPresentClasses = attendance.presentClasses + classesAttended[0];
  const newOverallPercentage = Math.round((newPresentClasses / newTotalClasses) * 100);

  const applyToday = () => {
    updateAttendance({
      totalClasses: newTotalClasses,
      presentClasses: newPresentClasses,
      absentClasses: newTotalClasses - newPresentClasses,
    });
    toast.success("Today's attendance recorded!");
    setClassesAttended([5]);
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-8">Daily Attendance Simulator</h1>
      
      <p className="text-muted-foreground mb-8">
        You have 7 classes today. Select how many you'll attend and see how it affects your overall percentage.
      </p>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Slider Card */}
        <Card className="shadow-soft">
          <CardHeader>
            <CardTitle>Today's Classes</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <div className="flex justify-between mb-4">
                <span className="text-sm text-muted-foreground">Classes to attend</span>
                <span className="text-2xl font-bold text-primary">{classesAttended[0]} / 7</span>
              </div>
              <Slider
                value={classesAttended}
                onValueChange={setClassesAttended}
                max={7}
                min={0}
                step={1}
                className="w-full"
              />
              <div className="flex justify-between mt-2 text-xs text-muted-foreground">
                <span>0</span>
                <span>7</span>
              </div>
            </div>

            <div className="space-y-3">
              <div className="p-4 bg-secondary rounded-lg">
                <p className="text-sm text-muted-foreground mb-1">Classes Attended</p>
                <p className="text-2xl font-bold">{classesAttended[0]} / {totalDailyClasses}</p>
              </div>
              <div className="p-4 bg-secondary rounded-lg">
                <p className="text-sm text-muted-foreground mb-1">Daily Attendance</p>
                <p className="text-2xl font-bold">{dailyPercentage}%</p>
              </div>
            </div>

            {classesAttended[0] >= 5 ? (
              <Alert className="bg-accent/10 border-accent">
                <AlertDescription className="text-accent-foreground">
                  ✓ Great! Attending {classesAttended[0]} classes keeps you on track.
                </AlertDescription>
              </Alert>
            ) : (
              <Alert className="bg-destructive/10 border-destructive">
                <AlertDescription className="text-destructive">
                  ⚠️ Attend at least 5 classes to stay above 75%
                </AlertDescription>
              </Alert>
            )}
          </CardContent>
        </Card>

        {/* Impact Card */}
        <Card className="shadow-soft">
          <CardHeader>
            <CardTitle>Impact on Overall Attendance</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3">
              <div className="p-4 bg-secondary rounded-lg">
                <p className="text-sm text-muted-foreground mb-1">Current Overall</p>
                <p className="text-2xl font-bold">
                  {attendance.totalClasses > 0 
                    ? Math.round((attendance.presentClasses / attendance.totalClasses) * 100)
                    : 0}%
                </p>
              </div>
              
              <div className="p-4 bg-gradient-primary text-primary-foreground rounded-lg">
                <p className="text-sm mb-1 opacity-90">New Overall (After Today)</p>
                <p className="text-3xl font-bold">{newOverallPercentage}%</p>
              </div>

              <div className="p-4 bg-muted rounded-lg">
                <div className="flex justify-between mb-2">
                  <span className="text-sm">Total Classes</span>
                  <span className="font-semibold">{attendance.totalClasses} → {newTotalClasses}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm">Present Classes</span>
                  <span className="font-semibold">{attendance.presentClasses} → {newPresentClasses}</span>
                </div>
              </div>
            </div>

            <Button 
              onClick={applyToday} 
              className="w-full bg-gradient-primary"
              size="lg"
            >
              Record Today's Attendance
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default DailyAttendance;
