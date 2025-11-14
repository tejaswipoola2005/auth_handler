import { useState, useEffect } from 'react';
import { me } from '../utils/auth';
import { useRouter } from 'next/router';

export default function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    async function checkAuth() {
      try {
        const data = await me();
        if (data.user) {
          setUser(data.user);
        }
      } catch (error) {
        console.log('Not authenticated');
      } finally {
        setLoading(false);
      }
    }
    checkAuth();
  }, []);

  if (loading) {
    return <div style={{ textAlign: 'center', marginTop: '100px' }}>Loading...</div>;
  }

  if (user) {
    return (
      <div className="dashboard">
        <h1>Welcome, {user.name} ({user.role})</h1>
        <p>This is the {user.role} dashboard</p>
        <div className="nav-links">
          <a href="/login" onClick={() => {
            document.cookie = 'token=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
            router.push('/login');
          }}>Logout</a>
        </div>
      </div>
    );
  }

  return (
    <div style={{ textAlign: 'center', marginTop: '100px' }}>
      <h1>Full-Stack Auth App</h1>
      <div className="nav-links">
        <a href="/signup">Sign Up</a>
        <a href="/login">Login</a>
      </div>
    </div>
  );
}
