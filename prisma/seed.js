const { PrismaClient } = require('@prisma/client');
const courses = require('../lib/courses.json');
const prisma = new PrismaClient(); const bcrypt = require('bcryptjs');
async function main(){
  for (const c of courses) {
    await prisma.course.upsert({ where:{slug:c.slug}, update:{title:c.title,category:c.category,level:c.level,summary:c.summary,track:c.track,regularFee:c.regularFee,launchFee:c.launchFee,modules:c.modules,capstones:c.capstones,published:true}, create:{slug:c.slug,title:c.title,category:c.category,level:c.level,summary:c.summary,track:c.track,regularFee:c.regularFee,launchFee:c.launchFee,modules:c.modules,capstones:c.capstones,published:true} });
  }
if(process.env.ADMIN_EMAIL && process.env.ADMIN_PASSWORD){ const email=process.env.ADMIN_EMAIL.toLowerCase(); await prisma.user.upsert({where:{email},update:{role:'ADMIN',passwordHash:await bcrypt.hash(process.env.ADMIN_PASSWORD,12)},create:{name:'Admin',email,role:'ADMIN',passwordHash:await bcrypt.hash(process.env.ADMIN_PASSWORD,12)}}); }
}
main().finally(()=>prisma.$disconnect());
