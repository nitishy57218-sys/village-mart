import { PrismaClient, Role } from '@prisma/client';
const prisma = new PrismaClient();
async function main(){
 const phone=process.env.ADMIN_PHONE; if(!phone){console.log('ADMIN_PHONE not set; skipping admin bootstrap.');return;}
 const name=process.env.ADMIN_NAME??'Village Mart Owner';
 const admin=await prisma.user.upsert({where:{phone},update:{name,role:Role.ADMIN},create:{phone,name,role:Role.ADMIN}});
 console.log(`Admin account ready for phone ${admin.phone}. Sign in using OTP after SMS is configured (development OTP is shown by the API).`);
}
main().finally(async()=>prisma.$disconnect());
