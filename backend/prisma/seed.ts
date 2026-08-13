import { PrismaClient, Prisma, Role } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  const password = await bcrypt.hash('password123', 10);

  const recruiter = await prisma.user.upsert({
    where: { email: 'recruiter@devboard.com' },
    update: {},
    create: {
      email: 'recruiter@devboard.com',
      password,
      name: 'Sophie Martin',
      role: Role.RECRUITER,
    },
  });

  const candidate = await prisma.user.upsert({
    where: { email: 'candidate@devboard.com' },
    update: {},
    create: {
      email: 'candidate@devboard.com',
      password,
      name: 'Lucas Bernard',
      role: Role.CANDIDATE,
    },
  });

  const jobs: Array<Omit<Prisma.JobCreateManyInput, 'recruiterId'>> = [
    {
      title: 'Développeur Full-Stack (React / Node.js)',
      description:
        'Rejoignez une équipe produit agile pour développer une plateforme SaaS. Vous interviendrez sur la conception, le développement et le déploiement de fonctionnalités de bout en bout (React + NestJS + PostgreSQL).',
      company: 'TechNova',
      location: 'Paris (hybride)',
      contractType: 'CDI',
      tags: ['react', 'node.js', 'typescript', 'postgresql'],
    },
    {
      title: 'Développeur Frontend JavaScript',
      description:
        'Au sein du pôle web, vous concevrez des interfaces modernes et accessibles avec React et TailwindCSS. Collaboration étroite avec les designers et les développeurs backend.',
      company: 'Atelier Digital',
      location: 'Lyon',
      contractType: 'CDD',
      tags: ['react', 'typescript', 'tailwindcss'],
    },
    {
      title: 'Stage Développeur Backend',
      description:
        'Stage de 6 mois au sein du pôle backend. Vous participerez au développement de nos API Node.js / TypeScript et à l’optimisation de nos requêtes SQL (Prisma, PostgreSQL).',
      company: 'CloudShift',
      location: 'Remote',
      contractType: 'STAGE',
      tags: ['node.js', 'typescript', 'prisma', 'sql'],
    },
    {
      title: 'Développeur Mobile Flutter Freelance',
      description:
        'Nous recherchons un développeur mobile freelance pour une mission de 3 mois : refonte de l’application mobile Flutter (firebase, REST API).',
      company: 'Mobilité+',
      location: 'Remote',
      contractType: 'FREELANCE',
      tags: ['flutter', 'dart', 'firebase'],
    },
    {
      title: 'Ingénieur DevOps',
      description:
        'Vous serez responsable de l’infrastructure cloud (AWS, Docker, Kubernetes), des pipelines CI/CD et de la supervision. Un profil axé automatisation et fiabilité.',
      company: 'Nova Systems',
      location: 'Bordeaux',
      contractType: 'CDI',
      tags: ['docker', 'kubernetes', 'aws', 'ci/cd'],
    },
    {
      title: 'Développeur Full-Stack (React / NestJS)',
      description:
        'Rejoignez une startup tech basée à Antananarivo pour développer des plateformes web de bout en bout. Poste à temps plein, travail hybride possible.',
      company: 'Digitalia MG',
      location: 'Antananarivo',
      contractType: 'CDI',
      tags: ['react', 'node.js', 'typescript', 'nestjs'],
    },
    {
      title: 'Développeur Mobile Flutter',
      description:
        'Conception et développement d’applications mobiles Flutter pour le marché malgache. Collaboration avec une équipe locale et clients à l’international.',
      company: 'MadaApp Studio',
      location: 'Antananarivo',
      contractType: 'CDD',
      tags: ['flutter', 'dart', 'firebase'],
    },
    {
      title: 'Stage Développeur Web (React / TypeScript)',
      description:
        'Stage de 6 mois au sein d’un studio digital à Toamasina. Vous participerez au développement d’interfaces React et à l’intégration d’API.',
      company: 'Coastline Digital',
      location: 'Toamasina',
      contractType: 'STAGE',
      tags: ['react', 'typescript', 'tailwindcss'],
    },
    {
      title: 'Développeur Freelance PHP / Laravel',
      description:
        'Mission freelance à distance pour une agence basée à Madagascar : maintenance et évolution d’applications Laravel (REST API, MySQL).',
      company: 'Teknika MG',
      location: 'Remote (Madagascar)',
      contractType: 'FREELANCE',
      tags: ['php', 'laravel', 'mysql'],
    },
  ];

  const jobRows: Prisma.JobCreateManyInput[] = [];
  for (const job of jobs) {
    const existing = await prisma.job.findFirst({ where: { title: job.title } });
    if (!existing) {
      jobRows.push({ ...job, recruiterId: recruiter.id });
    }
  }

  if (jobRows.length > 0) {
    await prisma.job.createMany({ data: jobRows });
  }

  const firstJob = await prisma.job.findFirst();
  if (firstJob) {
    const alreadyApplied = await prisma.application.findUnique({
      where: {
        jobId_candidateId: { jobId: firstJob.id, candidateId: candidate.id },
      },
    });
    if (!alreadyApplied) {
      await prisma.application.create({
        data: {
          jobId: firstJob.id,
          candidateId: candidate.id,
          resumeUrl: 'https://example.com/resume-candidate.pdf',
          status: 'APPLIED',
        },
      });
    }
  }

  console.log('Seed terminé');
  console.log('Recruteur : recruiter@devboard.com / password123');
  console.log('Candidat  : candidate@devboard.com / password123');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
