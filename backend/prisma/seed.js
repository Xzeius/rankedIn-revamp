const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

const mockCandidates = [
  {
    name: 'Rahul Sharma',
    email: 'rahul.sharma@example.com',
    resumeUrl: null,
    features: {
      skillsSimilarity: 9.0,
      skills: ['JavaScript', 'React', 'Node.js', 'PostgreSQL', 'Docker'],
      achievementsCount: 3,
      projectsCount: 4,
      projectScore: 8.5,
      internshipsCount: 2,
      cgpa: 8.9,
      certificationsCount: 3,
      experienceMonths: 6,  // full-time only
    },
  },
  {
    name: 'Priya Patel',
    email: 'priya.patel@example.com',
    resumeUrl: null,
    features: {
      skillsSimilarity: 8.0,
      skills: ['Python', 'Machine Learning', 'TensorFlow', 'SQL', 'FastAPI'],
      achievementsCount: 3,
      projectsCount: 5,
      projectScore: 9.0,
      internshipsCount: 1,
      cgpa: 9.2,
      certificationsCount: 4,
      experienceMonths: 0,  // full-time only
    },
  },
  {
    name: 'Aman Gupta',
    email: 'aman.gupta@example.com',
    resumeUrl: null,
    features: {
      skillsSimilarity: 7.5,
      skills: ['Java', 'Spring Boot', 'AWS', 'Kubernetes', 'MySQL'],
      achievementsCount: 2,
      projectsCount: 3,
      projectScore: 7.0,
      internshipsCount: 2,
      cgpa: 7.8,
      certificationsCount: 2,
      experienceMonths: 12,
    },
  },
  {
    name: 'Sneha Reddy',
    email: 'sneha.reddy@example.com',
    resumeUrl: null,
    features: {
      skillsSimilarity: 6.5,
      skills: ['React', 'TypeScript', 'GraphQL', 'Firebase', 'Tailwind'],
      achievementsCount: 2,
      projectsCount: 6,
      projectScore: 8.0,
      internshipsCount: 1,
      cgpa: 8.1,
      certificationsCount: 1,
      experienceMonths: 0,
    },
  },
  {
    name: 'Vikram Nair',
    email: 'vikram.nair@example.com',
    resumeUrl: null,
    features: {
      skillsSimilarity: 8.5,
      skills: ['Go', 'Rust', 'gRPC', 'Redis', 'PostgreSQL'],
      achievementsCount: 3,
      projectsCount: 2,
      projectScore: 9.5,
      internshipsCount: 3,
      cgpa: 7.5,
      certificationsCount: 5,
      experienceMonths: 18,
    },
  },
];

async function main() {
  console.log('🌱 Seeding database...');

  // Clear existing data
  await prisma.candidateFeature.deleteMany();
  await prisma.candidate.deleteMany();

  for (const candidate of mockCandidates) {
    const { features, ...candidateData } = candidate;

    const created = await prisma.candidate.create({
      data: {
        ...candidateData,
        features: {
          create: features,
        },
      },
      include: { features: true },
    });

    console.log(`  ✅ Created: ${created.name}`);
  }

  console.log(`\n✅ Seeded ${mockCandidates.length} candidates successfully!`);
}

main()
  .catch((e) => {
    console.error('❌ Seed failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
