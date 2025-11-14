import Link from 'next/link';

export default function Home() {
  return (
    <div style={{ textAlign: 'center', marginTop: '100px' }}>
      <h1>Full-Stack Auth App</h1>
      <div className="nav-links">
        <Link href="/signup">Sign Up</Link>
        <Link href="/login">Login</Link>
      </div>
    </div>
  );
}
