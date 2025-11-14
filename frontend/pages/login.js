import { useState } from 'react';
import { login } from '../utils/auth';
import { useRouter } from 'next/router';

export default function Login() {
  const [form,setForm] = useState({email:'',password:''});
  const router = useRouter();

  async function submit(e){
    e.preventDefault();
    const data = await login(form);
    if(data.user) router.push('/dashboard');
    else alert(data.msg || 'Invalid');
  }

  return (
    <form onSubmit={submit}>
      <input placeholder="Email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} />
      <input placeholder="Password" value={form.password} onChange={e=>setForm({...form,password:e.target.value})} type="password"/>
      <button type="submit">Login</button>
    </form>
  );
}
