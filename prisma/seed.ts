// Seed script - demo company with ~20 people

import { PrismaClient, UserRole } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Seeding database...')

  // 1. Create admin user
  const adminUser = await prisma.user.upsert({
    where: { email: 'admin@orgchart.com' },
    update: {},
    create: {
      email: 'admin@orgchart.com',
      name: 'Admin User',
      role: UserRole.ADMIN,
    },
  })

  console.log('✓ Admin user created:', adminUser.email)

  // 2. Create viewer user
  const viewerUser = await prisma.user.upsert({
    where: { email: 'viewer@orgchart.com' },
    update: {},
    create: {
      email: 'viewer@orgchart.com',
      name: 'Viewer User',
      role: UserRole.VIEWER,
    },
  })

  console.log('✓ Viewer user created:', viewerUser.email)

  // 3. Create teams
  const engineering = await prisma.team.upsert({
    where: { id: 'team-engineering' },
    update: {},
    create: {
      id: 'team-engineering',
      name: 'Engineering',
      color: '#3B82F6',
    },
  })

  const product = await prisma.team.upsert({
    where: { id: 'team-product' },
    update: {},
    create: {
      id: 'team-product',
      name: 'Product',
      color: '#8B5CF6',
    },
  })

  const sales = await prisma.team.upsert({
    where: { id: 'team-sales' },
    update: {},
    create: {
      id: 'team-sales',
      name: 'Sales',
      color: '#10B981',
    },
  })

  const marketing = await prisma.team.upsert({
    where: { id: 'team-marketing' },
    update: {},
    create: {
      id: 'team-marketing',
      name: 'Marketing',
      color: '#F59E0B',
    },
  })

  console.log('✓ Teams created')

  // 4. Create people with hierarchy
  const ceo = await prisma.person.upsert({
    where: { email: 'alice.johnson@company.com' },
    update: {},
    create: {
      firstName: 'Alice',
      lastName: 'Johnson',
      email: 'alice.johnson@company.com',
      jobTitle: 'CEO & Founder',
      photoUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alice',
      linkedinUrl: 'https://linkedin.com/in/alicejohnson',
      phone: '+420 123 456 789',
    },
  })

  // Engineering team
  const cto = await prisma.person.upsert({
    where: { email: 'bob.smith@company.com' },
    update: {},
    create: {
      firstName: 'Bob',
      lastName: 'Smith',
      email: 'bob.smith@company.com',
      jobTitle: 'CTO',
      teamId: engineering.id,
      managerId: ceo.id,
      photoUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Bob',
      linkedinUrl: 'https://linkedin.com/in/bobsmith',
    },
  })

  const engLead1 = await prisma.person.upsert({
    where: { email: 'charlie.brown@company.com' },
    update: {},
    create: {
      firstName: 'Charlie',
      lastName: 'Brown',
      email: 'charlie.brown@company.com',
      jobTitle: 'Engineering Lead',
      teamId: engineering.id,
      managerId: cto.id,
      photoUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Charlie',
    },
  })

  await prisma.person.upsert({
    where: { email: 'diana.prince@company.com' },
    update: {},
    create: {
      firstName: 'Diana',
      lastName: 'Prince',
      email: 'diana.prince@company.com',
      jobTitle: 'Senior Frontend Engineer',
      teamId: engineering.id,
      managerId: engLead1.id,
      photoUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Diana',
    },
  })

  await prisma.person.upsert({
    where: { email: 'evan.miller@company.com' },
    update: {},
    create: {
      firstName: 'Evan',
      lastName: 'Miller',
      email: 'evan.miller@company.com',
      jobTitle: 'Backend Engineer',
      teamId: engineering.id,
      managerId: engLead1.id,
      photoUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Evan',
    },
  })

  await prisma.person.upsert({
    where: { email: 'fiona.garcia@company.com' },
    update: {},
    create: {
      firstName: 'Fiona',
      lastName: 'Garcia',
      email: 'fiona.garcia@company.com',
      jobTitle: 'DevOps Engineer',
      teamId: engineering.id,
      managerId: cto.id,
      photoUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Fiona',
    },
  })

  // Product team
  const cpo = await prisma.person.upsert({
    where: { email: 'george.wilson@company.com' },
    update: {},
    create: {
      firstName: 'George',
      lastName: 'Wilson',
      email: 'george.wilson@company.com',
      jobTitle: 'Chief Product Officer',
      teamId: product.id,
      managerId: ceo.id,
      photoUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=George',
      linkedinUrl: 'https://linkedin.com/in/georgewilson',
    },
  })

  await prisma.person.upsert({
    where: { email: 'hannah.lee@company.com' },
    update: {},
    create: {
      firstName: 'Hannah',
      lastName: 'Lee',
      email: 'hannah.lee@company.com',
      jobTitle: 'Product Manager',
      teamId: product.id,
      managerId: cpo.id,
      photoUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Hannah',
    },
  })

  await prisma.person.upsert({
    where: { email: 'ian.davies@company.com' },
    update: {},
    create: {
      firstName: 'Ian',
      lastName: 'Davies',
      email: 'ian.davies@company.com',
      jobTitle: 'UX Designer',
      teamId: product.id,
      managerId: cpo.id,
      photoUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Ian',
    },
  })

  // Sales team
  const cro = await prisma.person.upsert({
    where: { email: 'julia.martinez@company.com' },
    update: {},
    create: {
      firstName: 'Julia',
      lastName: 'Martinez',
      email: 'julia.martinez@company.com',
      jobTitle: 'Chief Revenue Officer',
      teamId: sales.id,
      managerId: ceo.id,
      photoUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Julia',
    },
  })

  const salesLead = await prisma.person.upsert({
    where: { email: 'kevin.anderson@company.com' },
    update: {},
    create: {
      firstName: 'Kevin',
      lastName: 'Anderson',
      email: 'kevin.anderson@company.com',
      jobTitle: 'Sales Lead',
      teamId: sales.id,
      managerId: cro.id,
      photoUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Kevin',
    },
  })

  await prisma.person.upsert({
    where: { email: 'laura.thompson@company.com' },
    update: {},
    create: {
      firstName: 'Laura',
      lastName: 'Thompson',
      email: 'laura.thompson@company.com',
      jobTitle: 'Account Executive',
      teamId: sales.id,
      managerId: salesLead.id,
      photoUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Laura',
    },
  })

  await prisma.person.upsert({
    where: { email: 'mike.robinson@company.com' },
    update: {},
    create: {
      firstName: 'Mike',
      lastName: 'Robinson',
      email: 'mike.robinson@company.com',
      jobTitle: 'Sales Development Rep',
      teamId: sales.id,
      managerId: salesLead.id,
      photoUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Mike',
    },
  })

  // Marketing team
  const cmo = await prisma.person.upsert({
    where: { email: 'nancy.white@company.com' },
    update: {},
    create: {
      firstName: 'Nancy',
      lastName: 'White',
      email: 'nancy.white@company.com',
      jobTitle: 'Chief Marketing Officer',
      teamId: marketing.id,
      managerId: ceo.id,
      photoUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Nancy',
    },
  })

  await prisma.person.upsert({
    where: { email: 'oliver.harris@company.com' },
    update: {},
    create: {
      firstName: 'Oliver',
      lastName: 'Harris',
      email: 'oliver.harris@company.com',
      jobTitle: 'Content Marketing Manager',
      teamId: marketing.id,
      managerId: cmo.id,
      photoUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Oliver',
    },
  })

  await prisma.person.upsert({
    where: { email: 'paula.clark@company.com' },
    update: {},
    create: {
      firstName: 'Paula',
      lastName: 'Clark',
      email: 'paula.clark@company.com',
      jobTitle: 'Social Media Specialist',
      teamId: marketing.id,
      managerId: cmo.id,
      photoUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Paula',
    },
  })

  // Additional staff
  await prisma.person.upsert({
    where: { email: 'quinn.lewis@company.com' },
    update: {},
    create: {
      firstName: 'Quinn',
      lastName: 'Lewis',
      email: 'quinn.lewis@company.com',
      jobTitle: 'Executive Assistant',
      managerId: ceo.id,
      photoUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Quinn',
    },
  })

  await prisma.person.upsert({
    where: { email: 'rachel.walker@company.com' },
    update: {},
    create: {
      firstName: 'Rachel',
      lastName: 'Walker',
      email: 'rachel.walker@company.com',
      jobTitle: 'HR Manager',
      managerId: ceo.id,
      photoUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Rachel',
    },
  })

  await prisma.person.upsert({
    where: { email: 'steve.hall@company.com' },
    update: {},
    create: {
      firstName: 'Steve',
      lastName: 'Hall',
      email: 'steve.hall@company.com',
      jobTitle: 'Finance Director',
      managerId: ceo.id,
      photoUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Steve',
    },
  })

  console.log('✓ People created (20 total)')
  console.log('✅ Seeding complete!')
}

main()
  .catch((e) => {
    console.error('❌ Seeding failed:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
