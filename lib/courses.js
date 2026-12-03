import seedCourses from './courses.json';
import { prisma, dbConfigured } from './prisma';
export async function getCourses(){
  if (!dbConfigured()) return seedCourses;
  try {
    const rows = await prisma.course.findMany({ where:{published:true}, orderBy:{title:'asc'} });
    return rows.length ? rows : seedCourses;
  } catch { return seedCourses; }
}
export async function getCourse(slug){
  if (dbConfigured()) {
    try { const row = await prisma.course.findUnique({ where:{slug} }); if (row) return row; } catch {}
  }
  return seedCourses.find(c=>c.slug===slug) || null;
}
export const inr = n => '₹' + Number(n).toLocaleString('en-IN');
