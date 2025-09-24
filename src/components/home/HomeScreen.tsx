import React, { useState } from 'react';
import { 
  Plus, 
  MapPin, 
  Bell, 
  User, 
  Search, 
  Filter,
  Camera,
  Clock,
  CheckCircle,
  AlertCircle
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';

interface HomeScreenProps {
  onLogout: () => void;
}

const HomeScreen: React.FC<HomeScreenProps> = ({ onLogout }) => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const { toast } = useToast();

  const categories = [
    { id: 'all', name: 'All', icon: '🏛️' },
    { id: 'potholes', name: 'Potholes', icon: '🕳️' },
    { id: 'streetlights', name: 'Street Lights', icon: '💡' },
    { id: 'sanitation', name: 'Sanitation', icon: '🗑️' },
    { id: 'others', name: 'Others', icon: '⚠️' },
  ];

  const recentReports = [
    {
      id: 1,
      title: 'Pothole on Main Street',
      description: 'Large pothole causing traffic issues',
      category: 'potholes',
      status: 'pending',
      time: '2 hours ago',
      location: 'Main St, Downtown',
      image: null
    },
    {
      id: 2,
      title: 'Broken Street Light',
      description: 'Street light not working since yesterday',
      category: 'streetlights',
      status: 'acknowledged',
      time: '5 hours ago',
      location: 'Oak Avenue',
      image: null
    },
    {
      id: 3,
      title: 'Overflowing Trash Bin',
      description: 'Garbage bin overflowing near park entrance',
      category: 'sanitation',
      status: 'resolved',
      time: '1 day ago',
      location: 'Central Park',
      image: null
    }
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'pending':
        return <Clock className="h-4 w-4 text-warning" />;
      case 'acknowledged':
        return <AlertCircle className="h-4 w-4 text-primary" />;
      case 'resolved':
        return <CheckCircle className="h-4 w-4 text-success" />;
      default:
        return <Clock className="h-4 w-4 text-muted-foreground" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending':
        return 'bg-warning text-warning-foreground';
      case 'acknowledged':
        return 'bg-primary text-primary-foreground';
      case 'resolved':
        return 'bg-success text-success-foreground';
      default:
        return 'bg-muted text-muted-foreground';
    }
  };

  const handleReportIssue = () => {
    toast({
      title: "Report Issue",
      description: "Opening camera to capture issue...",
    });
  };

  const handleNotifications = () => {
    toast({
      title: "Notifications",
      description: "You have 2 new updates on your reports",
    });
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-gradient-primary text-white p-4 pb-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold">CivicReport</h1>
            <p className="text-white/80">Good morning, Citizen</p>
          </div>
          <div className="flex items-center space-x-3">
            <Button
              variant="ghost"
              size="sm"
              onClick={handleNotifications}
              className="text-white hover:bg-white/20 relative"
            >
              <Bell className="h-5 w-5" />
              <div className="absolute -top-1 -right-1 w-3 h-3 bg-accent rounded-full"></div>
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={onLogout}
              className="text-white hover:bg-white/20"
            >
              <User className="h-5 w-5" />
            </Button>
          </div>
        </div>

        {/* Search Bar */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-white/60 h-5 w-5" />
          <Input
            placeholder="Search reports or locations..."
            className="pl-12 bg-white/10 border-white/20 text-white placeholder-white/60 focus:bg-white/20"
          />
        </div>
      </div>

      {/* Quick Stats */}
      <div className="px-4 -mt-3">
        <div className="grid grid-cols-3 gap-3 mb-6">
          <Card className="bg-white shadow-md">
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-primary">24</div>
              <div className="text-xs text-muted-foreground">Your Reports</div>
            </CardContent>
          </Card>
          <Card className="bg-white shadow-md">
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-success">18</div>
              <div className="text-xs text-muted-foreground">Resolved</div>
            </CardContent>
          </Card>
          <Card className="bg-white shadow-md">
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-warning">6</div>
              <div className="text-xs text-muted-foreground">Pending</div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Category Filter */}
      <div className="px-4 mb-6">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-lg font-semibold">Categories</h2>
          <Button variant="ghost" size="sm">
            <Filter className="h-4 w-4 mr-2" />
            Filter
          </Button>
        </div>
        <div className="flex overflow-x-auto space-x-3 pb-2">
          {categories.map((category) => (
            <Button
              key={category.id}
              variant={selectedCategory === category.id ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedCategory(category.id)}
              className="flex-shrink-0 whitespace-nowrap"
            >
              <span className="mr-2">{category.icon}</span>
              {category.name}
            </Button>
          ))}
        </div>
      </div>

      {/* Recent Reports */}
      <div className="px-4 mb-6">
        <h2 className="text-lg font-semibold mb-3">Recent Reports</h2>
        <div className="space-y-3">
          {recentReports.map((report) => (
            <Card key={report.id} className="report-card">
              <CardContent className="p-4">
                <div className="flex items-start justify-between mb-2">
                  <div className="flex-1">
                    <h3 className="font-semibold text-foreground mb-1">{report.title}</h3>
                    <p className="text-sm text-muted-foreground mb-2">{report.description}</p>
                    <div className="flex items-center text-xs text-muted-foreground">
                      <MapPin className="h-3 w-3 mr-1" />
                      {report.location}
                      <span className="mx-2">•</span>
                      {report.time}
                    </div>
                  </div>
                  <div className="flex flex-col items-end space-y-2">
                    <Badge className={getStatusColor(report.status)} variant="secondary">
                      <div className="flex items-center">
                        {getStatusIcon(report.status)}
                        <span className="ml-1 capitalize">{report.status}</span>
                      </div>
                    </Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Live Map Placeholder */}
      <div className="px-4 mb-20">
        <h2 className="text-lg font-semibold mb-3">Live Map</h2>
        <Card className="h-48 bg-gradient-to-br from-primary/5 to-secondary/5">
          <CardContent className="p-4 h-full flex items-center justify-center">
            <div className="text-center">
              <MapPin className="h-12 w-12 text-primary mx-auto mb-2" />
              <p className="text-muted-foreground">Interactive map coming soon</p>
              <p className="text-sm text-muted-foreground">View all reported issues in your area</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Floating Action Button */}
      <div className="fixed bottom-6 right-6">
        <Button
          onClick={handleReportIssue}
          size="lg"
          className="w-16 h-16 rounded-full bg-gradient-secondary hover:scale-105 transition-transform shadow-lg"
        >
          <Plus className="h-8 w-8" />
        </Button>
      </div>

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-border p-4">
        <div className="flex justify-around">
          <Button variant="ghost" className="flex-col space-y-1">
            <MapPin className="h-5 w-5" />
            <span className="text-xs">Home</span>
          </Button>
          <Button variant="ghost" className="flex-col space-y-1" onClick={handleReportIssue}>
            <Camera className="h-5 w-5" />
            <span className="text-xs">Report</span>
          </Button>
          <Button variant="ghost" className="flex-col space-y-1" onClick={handleNotifications}>
            <Bell className="h-5 w-5" />
            <span className="text-xs relative">
              Alerts
              <div className="absolute -top-1 -right-1 w-2 h-2 bg-accent rounded-full"></div>
            </span>
          </Button>
          <Button variant="ghost" className="flex-col space-y-1" onClick={onLogout}>
            <User className="h-5 w-5" />
            <span className="text-xs">Profile</span>
          </Button>
        </div>
      </div>
    </div>
  );
};

export default HomeScreen;