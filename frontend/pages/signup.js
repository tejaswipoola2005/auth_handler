import { useState } from 'react';
import { signup } from '../utils/auth';
import { useRouter } from 'next/router';

export default function Signup(){
  const [form,setForm] = useState({name:'', email:'', password:'', role:'User'});
  const router = useRouter();

  async function submit(e){
    e.preventDefault();
    const data = await signup(form);
    if(data.user) router.push('/dashboard');
    else alert(data.msg || 'Error');
  }

  return (
    <form onSubmit={submit}>
      <input placeholder="Name" value={form.name} onChange={e=>setForm({...form,name:e.target.value})} required />
      <input placeholder="Email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} type="email" required />
      <input placeholder="Password" value={form.password} onChange={e=>setForm({...form,password:e.target.value})} type="password" required />
      <select value={form.role} onChange={e=>setForm({...form,role:e.target.value})}>
        <option>User</option>
        <option>Admin</option>
      </select>
      <button type="submit">Sign up</button>
    </form>
  );
}
