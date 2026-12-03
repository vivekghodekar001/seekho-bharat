import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getCourse, inr } from '../../../lib/courses';
export default async function CoursePage({params}){
  const c=await getCourse(params.slug); if(!c) notFound();
  return <main><section className="card" style={{marginTop:22}}><span className="tag">{c.category}</span><span className="tag">{c.level}</span><h1 style={{fontSize:44}}>{c.title}</h1><p className="muted">{c.summary}</p><p><span className="price">{inr(c.launchFee)}</span> <span className="strike">{inr(c.regularFee)}</span></p><Link className="btn primary" href={`/checkout/${c.slug}`}>Buy Course</Link></section><section className="card"><h2>Modules</h2>{c.modules?.map((m,i)=><div key={i}><h3>{m.title}</h3><p className="muted">{m.topics}</p></div>)}<h2>Capstone project options</h2><ul>{c.capstones?.map((x,i)=><li key={i}>{x}</li>)}</ul></section></main>;
}
