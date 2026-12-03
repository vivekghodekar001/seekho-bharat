import './globals.css';
import Link from 'next/link';
import { getSession } from '../lib/auth';
export const metadata = { title:'SEEKHO BHARAT', description:'AI & Data Science courses' };
export default async function RootLayout({children}){
  const session = await getSession();
  return <html lang="en"><body><div className="wrap"><header className="nav"><Link className="brand" href="/"><span className="logo">SB</span><span><b>SEEKHO BHARAT</b><small>LEARN · BUILD · GET HIRED</small></span></Link><nav className="links"><Link className="pill" href="/">Home</Link><Link className="pill" href="/#courses">Courses</Link>{session ? <><Link className="pill" href="/dashboard">My Learning</Link>{session.role==='ADMIN' && <Link className="pill" href="/admin">Admin</Link>}<form action="/api/auth/logout" method="post"><button className="btn" type="submit">Logout</button></form></> : <><Link className="pill" href="/login">Login</Link><Link className="btn primary" href="/register">Register</Link></>}</nav></header>{children}</div></body></html>;
}
