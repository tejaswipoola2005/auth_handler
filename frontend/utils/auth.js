export const BACKEND = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

export async function signup(data) {
  const res = await fetch(`${BACKEND}/auth/signup`, {
    method:'POST',
    headers: {'Content-Type':'application/json'},
    credentials: 'include',
    body: JSON.stringify(data)
  });
  return res.json();
}

export async function login(data) {
  const res = await fetch(`${BACKEND}/auth/login`, {
    method:'POST',
    headers: {'Content-Type':'application/json'},
    credentials: 'include',
    body: JSON.stringify(data)
  });
  return res.json();
}

export async function me() {
  const res = await fetch(`${BACKEND}/auth/me`, {
    method:'GET',
    credentials: 'include'
  });
  return res.json();
}
