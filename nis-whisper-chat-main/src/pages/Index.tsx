import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/contexts/AuthContext';

const Index = () => {
  const { user, loading } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!loading && user) {
      navigate('/chat');
    }
  }, [user, loading, navigate]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Loading...</h1>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <div className="text-center max-w-md mx-auto p-6">
        <h1 className="text-4xl font-bold mb-4">NISTXT</h1>
        <p className="text-xl text-muted-foreground mb-8">
          Private messaging that disappears in 10 minutes
        </p>
        <div className="space-y-4">
          <Button 
            onClick={() => navigate('/auth')}
            size="lg"
            className="w-full"
          >
            Get Started
          </Button>
          <p className="text-sm text-muted-foreground">
            Secure • Private • Ephemeral
          </p>
        </div>
      </div>
    </div>
  );
};

export default Index;
