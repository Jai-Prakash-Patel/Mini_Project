import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useNavigate } from "react-router-dom";
import { Calculator, TrendingUp, Calendar, BarChart3 } from "lucide-react";
import heroImage from "@/assets/hero-classroom.jpg";

const Home = () => {
  const navigate = useNavigate();

  const features = [
    {
      icon: Calculator,
      title: "Easy Calculation",
      description: "Calculate your attendance percentage instantly with our simple calculator",
    },
    {
      icon: TrendingUp,
      title: "Visual Insights",
      description: "Track your progress with beautiful charts and graphs",
    },
    {
      icon: Calendar,
      title: "Daily Simulation",
      description: "Simulate daily attendance and see how it affects your overall percentage",
    },
    {
      icon: BarChart3,
      title: "Multi-Subject Support",
      description: "Track attendance separately for each subject you're enrolled in",
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h1 className="text-5xl lg:text-6xl font-bold leading-tight">
              Track and Predict Your{" "}
              <span className="bg-gradient-primary bg-clip-text text-transparent">
                Attendance
              </span>
            </h1>
            <p className="text-xl text-muted-foreground">
              A smarter way to manage your classes and stay above 75%
            </p>
            <Button 
              size="lg" 
              onClick={() => navigate("/calculator")}
              className="bg-gradient-primary hover:opacity-90 shadow-soft"
            >
              Start Tracking Attendance
            </Button>
          </div>
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-primary opacity-20 blur-3xl rounded-full"></div>
            <img
              src={heroImage}
              alt="Students in classroom"
              className="relative rounded-2xl shadow-medium"
            />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="container mx-auto px-4 py-20">
        <h2 className="text-3xl font-bold text-center mb-12">
          Everything You Need to Track Attendance
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <Card key={index} className="border-border hover:shadow-soft transition-all">
              <CardContent className="pt-6">
                <div className="w-12 h-12 rounded-lg bg-secondary flex items-center justify-center mb-4">
                  <feature.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-semibold text-lg mb-2">{feature.title}</h3>
                <p className="text-muted-foreground text-sm">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
