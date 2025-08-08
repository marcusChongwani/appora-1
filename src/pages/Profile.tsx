import { ArrowLeft, Edit, X } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useState, useEffect } from "react";
import { HomeNavigation } from "@/components/HomeNavigation";
import { useAuth } from "@/contexts/AuthContext";

export default function Profile() {
  const navigate = useNavigate();
  const { user, isAuthenticated, setShowAuthDrawer, logout } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    firstName: user?.firstName || "",
    lastName: user?.lastName || "",
    mobile: user?.phone || "",
    email: user?.email || "",
    day: "",
    month: "",
    year: "",
    gender: ""
  });

  useEffect(() => {
    if (!isAuthenticated) {
      setShowAuthDrawer(true);
    } else if (user) {
      setFormData({
        firstName: user.firstName,
        lastName: user.lastName,
        mobile: user.phone,
        email: user.email,
        day: "",
        month: "",
        year: "",
        gender: ""
      });
    }
  }, [isAuthenticated, user, setShowAuthDrawer]);

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-background pb-20 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-xl font-semibold mb-2">Please log in</h2>
          <p className="text-muted-foreground mb-4">You need to log in to view your profile</p>
          <Button onClick={() => setShowAuthDrawer(true)}>
            Log in
          </Button>
        </div>
        <HomeNavigation />
      </div>
    );
  }

  const handleSave = () => {
    setIsEditing(false);
    // Save logic would go here
  };

  if (isEditing) {
    return (
      <div className="min-h-screen bg-background pb-20">
        {/* Header */}
        <div className="sticky top-0 bg-background/95 backdrop-blur-sm border-b border-border z-10">
          <div className="flex items-center justify-between p-4">
            <div className="w-9" />
            <h1 className="text-xl font-bold">Edit profile details</h1>
            <button
              onClick={() => setIsEditing(false)}
              className="p-2 -mr-2 rounded-lg hover:bg-muted transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="p-4 space-y-6">
          <div className="space-y-4">
            <div>
              <Label htmlFor="firstName">First name</Label>
              <Input
                id="firstName"
                value={formData.firstName}
                onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                className="mt-1"
              />
            </div>

            <div>
              <Label htmlFor="lastName">Last name</Label>
              <Input
                id="lastName"
                value={formData.lastName}
                onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                className="mt-1"
              />
            </div>

            <div>
              <Label>Mobile number</Label>
              <div className="flex gap-2 mt-1">
                <Select defaultValue="+260">
                  <SelectTrigger className="w-24">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="+260">+260</SelectItem>
                    <SelectItem value="+1">+1</SelectItem>
                    <SelectItem value="+44">+44</SelectItem>
                  </SelectContent>
                </Select>
                <Input
                  value={formData.mobile}
                  onChange={(e) => setFormData({ ...formData, mobile: e.target.value })}
                  className="flex-1"
                />
              </div>
            </div>

            <div>
              <Label htmlFor="email">Email address</Label>
              <Input
                id="email"
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="mt-1"
              />
            </div>

            <div>
              <Label>Date of birth</Label>
              <div className="flex gap-2 mt-1">
                <Input
                  placeholder="Day"
                  value={formData.day}
                  onChange={(e) => setFormData({ ...formData, day: e.target.value })}
                />
                <Select value={formData.month} onValueChange={(value) => setFormData({ ...formData, month: value })}>
                  <SelectTrigger>
                    <SelectValue placeholder="Month" />
                  </SelectTrigger>
                  <SelectContent>
                    {Array.from({ length: 12 }, (_, i) => (
                      <SelectItem key={i + 1} value={(i + 1).toString()}>
                        {new Date(0, i).toLocaleString('default', { month: 'long' })}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <Input
                  placeholder="Year"
                  value={formData.year}
                  onChange={(e) => setFormData({ ...formData, year: e.target.value })}
                />
              </div>
            </div>

            <div>
              <Label>Gender</Label>
              <Select value={formData.gender} onValueChange={(value) => setFormData({ ...formData, gender: value })}>
                <SelectTrigger className="mt-1">
                  <SelectValue placeholder="Select Option" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="male">Male</SelectItem>
                  <SelectItem value="female">Female</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                  <SelectItem value="prefer-not-to-say">Prefer not to say</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

            <Button onClick={handleSave} className="w-full bg-foreground text-background hover:bg-foreground/90">
            Save
          </Button>
          
          <Button 
            onClick={logout} 
            variant="outline" 
            className="w-full mt-4"
          >
            Log out
          </Button>
        </div>

        <HomeNavigation />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Header */}
      <div className="sticky top-0 bg-background/95 backdrop-blur-sm z-10">
        <div className="flex items-center justify-start p-4">
          <h1 className="text-xl font-bold">My profile</h1>
        </div>
      </div>

      <div className="p-4">
        <Card className="p-6">
          <div className="flex justify-end mb-4">
            <Button
              variant="ghost"
              onClick={() => setIsEditing(true)}
              className="text-primary hover:text-primary/80"
            >
              Edit
            </Button>
          </div>

          <div className="flex flex-col items-center text-center mb-6">
            <div className="w-24 h-24 rounded-full bg-gradient-to-br from-pink-400 via-purple-500 to-purple-600 mb-4 overflow-hidden">
              <img 
                src="" 
               
                className="w-full h-full object-cover"
              />
            </div>
            <h2 className="text-xl font-bold">{formData.firstName} {formData.lastName}</h2>
          </div>

          <div className="space-y-4">
            <div>
              <div className="text-sm font-medium text-muted-foreground mb-1">First name</div>
              <div className="text-foreground">{formData.firstName}</div>
            </div>

            <div>
              <div className="text-sm font-medium text-muted-foreground mb-1">Last name</div>
              <div className="text-foreground">{formData.lastName}</div>
            </div>

            <div>
              <div className="text-sm font-medium text-muted-foreground mb-1">Mobile Number</div>
              <div className="text-foreground">+260 {formData.mobile}</div>
            </div>

            <div>
              <div className="text-sm font-medium text-muted-foreground mb-1">Email</div>
              <div className="text-foreground">{formData.email}</div>
            </div>

            <div>
              <div className="text-sm font-medium text-muted-foreground mb-1">Date of birth</div>
              <div className="text-foreground">-</div>
            </div>

            <div>
              <div className="text-sm font-medium text-muted-foreground mb-1">Gender</div>
              <div className="text-foreground">-</div>
            </div>
            </div>
          </Card>
          
          <div className="mt-6">
            <Button 
              onClick={logout} 
              variant="outline" 
              className="w-full"
            >
              Log out
            </Button>
          </div>
        </div>

        <HomeNavigation />
      </div>
    );
  }