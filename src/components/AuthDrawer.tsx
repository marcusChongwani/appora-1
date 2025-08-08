import React, { useState } from "react";
import { X, Apple } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Drawer, DrawerContent, DrawerClose } from "@/components/ui/drawer";
import { useAuth } from "@/contexts/AuthContext";
import { toast } from "sonner";

export const AuthDrawer = () => {
  const { showAuthDrawer, setShowAuthDrawer, login, signup } = useAuth();
  const [step, setStep] = useState<'email' | 'details'>('email');
  const [isSignUp, setIsSignUp] = useState(true);
  const [email, setEmail] = useState('');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [password, setPassword] = useState('');
  const [phone, setPhone] = useState('');
  const [loading, setLoading] = useState(false);

  const handleEmailContinue = () => {
    if (!email) {
      toast.error('Please enter your email');
      return;
    }
    setStep('details');
  };

  const handleSignUp = async () => {
    if (!firstName || !lastName || !password || !phone) {
      toast.error('Please fill in all fields');
      return;
    }

    setLoading(true);
    const success = await signup({
      email,
      firstName,
      lastName,
      phone,
      password
    });

    if (success) {
      toast.success('Account created successfully!');
      resetForm();
    } else {
      toast.error('Email already exists');
    }
    setLoading(false);
  };

  const handleLogin = async () => {
    if (!password) {
      toast.error('Please enter your password');
      return;
    }

    setLoading(true);
    const success = await login(email, password);

    if (success) {
      toast.success('Logged in successfully!');
      resetForm();
    } else {
      toast.error('Invalid email or password');
    }
    setLoading(false);
  };

  const resetForm = () => {
    setStep('email');
    setEmail('');
    setFirstName('');
    setLastName('');
    setPassword('');
    setPhone('');
    setIsSignUp(true);
  };

  const handleClose = () => {
    setShowAuthDrawer(false);
    resetForm();
  };

  return (
    <Drawer open={showAuthDrawer} onOpenChange={setShowAuthDrawer}>
      <DrawerContent className="h-[90vh]">
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b">
            <h2 className="text-xl font-semibold">
              {step === 'email' ? 'Log in or sign up' : 'Create Account'}
            </h2>
            <DrawerClose asChild>
              <Button variant="ghost" size="icon" onClick={handleClose}>
                <X className="h-5 w-5" />
              </Button>
            </DrawerClose>
          </div>

          <div className="flex-1 p-4 space-y-6">
            {step === 'email' ? (
              <>
                <p className="text-muted-foreground">
                  Create an account or log in to book and manage your appointments
                </p>

                {/* Social Login Buttons */}
                <div className="space-y-3">
                  <Button variant="outline" className="w-full h-12 justify-start gap-3">
                    <Apple className="h-5 w-5" />
                    Continue with Apple
                  </Button>
                  <Button variant="outline" className="w-full h-12 justify-start gap-3">
                    <svg className="h-5 w-5" viewBox="0 0 24 24">
                      <path fill="#1877F2" d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                    </svg>
                    Continue with Facebook
                  </Button>
                  <Button variant="outline" className="w-full h-12 justify-start gap-3">
                    <svg className="h-5 w-5" viewBox="0 0 24 24">
                      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                      <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                    </svg>
                    Continue with Google
                  </Button>
                </div>

                <div className="flex items-center gap-4">
                  <div className="flex-1 h-px bg-border"></div>
                  <span className="text-muted-foreground">OR</span>
                  <div className="flex-1 h-px bg-border"></div>
                </div>

                <div className="space-y-4">
                  <Input
                    type="email"
                    placeholder="Email address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="h-12"
                  />
                  <Button 
                    onClick={handleEmailContinue}
                    className="w-full h-12"
                    disabled={!email}
                  >
                    Continue
                  </Button>
                </div>
              </>
            ) : (
              <>
                <div className="space-y-1">
                  <p className="text-sm text-muted-foreground">
                    You're almost there! Create your new account for
                  </p>
                  <p className="font-medium">{email}</p>
                  <p className="text-sm text-muted-foreground">
                    by completing these details
                  </p>
                </div>

                <div className="space-y-4">
                  {isSignUp && (
                    <>
                      <div>
                        <label className="text-sm font-medium mb-2 block">First name</label>
                        <Input
                          value={firstName}
                          onChange={(e) => setFirstName(e.target.value)}
                          className="h-12"
                        />
                      </div>
                      <div>
                        <label className="text-sm font-medium mb-2 block">Last name</label>
                        <Input
                          value={lastName}
                          onChange={(e) => setLastName(e.target.value)}
                          className="h-12"
                        />
                      </div>
                    </>
                  )}
                  
                  <div>
                    <label className="text-sm font-medium mb-2 block">Password</label>
                    <Input
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="h-12"
                    />
                  </div>

                  {isSignUp && (
                    <div>
                      <label className="text-sm font-medium mb-2 block">Mobile number</label>
                      <div className="flex gap-2">
                        <select className="px-3 py-3 border rounded-md bg-background">
                          <option>+260</option>
                        </select>
                        <Input
                          type="tel"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          className="h-12 flex-1"
                        />
                      </div>
                    </div>
                  )}

                  {isSignUp && (
                    <div className="space-y-3 pt-2">
                      <div className="flex items-start gap-3">
                        <div className="w-5 h-5 rounded-sm bg-primary flex items-center justify-center mt-0.5">
                          <svg className="w-3 h-3 text-primary-foreground" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                          </svg>
                        </div>
                        <p className="text-sm text-muted-foreground">
                          I agree to the <span className="text-primary">Privacy Policy</span>, <span className="text-primary">Terms of Use</span> and <span className="text-primary">Terms of Service</span>
                        </p>
                      </div>
                      <div className="flex items-start gap-3">
                        <div className="w-5 h-5 rounded-sm bg-primary flex items-center justify-center mt-0.5">
                          <svg className="w-3 h-3 text-primary-foreground" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                          </svg>
                        </div>
                        <p className="text-sm text-muted-foreground">
                          I do not wish to receive marketing notifications with offers and news
                        </p>
                      </div>
                    </div>
                  )}

                  <Button 
                    onClick={isSignUp ? handleSignUp : handleLogin}
                    className="w-full h-12"
                    disabled={loading}
                  >
                    {loading ? 'Please wait...' : 'Continue'}
                  </Button>

                  <div className="text-center">
                    <Button 
                      variant="link" 
                      onClick={() => setIsSignUp(!isSignUp)}
                      className="text-sm"
                    >
                      {isSignUp ? 'Already have an account? Log in' : 'Need an account? Sign up'}
                    </Button>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </DrawerContent>
    </Drawer>
  );
};