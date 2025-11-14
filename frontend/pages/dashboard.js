import { useEffect, useState } from 'react';
import { me } from '../utils/auth';
import { useRouter } from 'next/router';

export default function Dashboard(){
  const [user,setUser] = useState(null);
  const router = useRouter();

  useEffect(()=> {
    async function load() {
      const data = await me();
      if(!data.user) router.push('/login');
      else setUser(data.user);
    }
    load();
  },[]);

  if(!user) return <div>Loading...</div>;

  return (
    <div>
      <h1>Welcome, {user.name} ({user.role})</h1>
      <p>This is the {user.role} dashboard</p>
    </div>
  );
}
