require('dotenv/config');

const bcrypt = require('bcrypt');
const { PrismaPg } = require('@prisma/adapter-pg');
const { PrismaClient, Role, ArticleStatus } = require('@prisma/client');

async function main() {
  if (!process.env.DATABASE_URL) {
    throw new Error('DATABASE_URL is not set');
  }

  const adapter = new PrismaPg({
    connectionString: process.env.DATABASE_URL,
  });
  const prisma = new PrismaClient({ adapter });

  try {
    const adminPassword = await bcrypt.hash('Admin123!', 10);
    const authorPassword = await bcrypt.hash('Author123!', 10);

    const [admin, author] = await Promise.all([
      prisma.user.upsert({
        where: { email: 'admin.cms@example.com' },
        update: {
          name: 'CMS Admin',
          password: adminPassword,
          role: Role.ADMIN,
        },
        create: {
          email: 'admin.cms@example.com',
          name: 'CMS Admin',
          password: adminPassword,
          role: Role.ADMIN,
        },
      }),
      prisma.user.upsert({
        where: { email: 'author.cms@example.com' },
        update: {
          name: 'Demo Author',
          password: authorPassword,
          role: Role.AUTHOR,
        },
        create: {
          email: 'author.cms@example.com',
          name: 'Demo Author',
          password: authorPassword,
          role: Role.AUTHOR,
        },
      }),
    ]);

    const categories = await Promise.all([
      prisma.category.upsert({
        where: { slug: 'kampus' },
        update: { name: 'Kampus' },
        create: { name: 'Kampus', slug: 'kampus' },
      }),
      prisma.category.upsert({
        where: { slug: 'penelitian' },
        update: { name: 'Penelitian' },
        create: { name: 'Penelitian', slug: 'penelitian' },
      }),
    ]);

    const tags = await Promise.all([
      prisma.tag.upsert({
        where: { slug: 'unipi' },
        update: { name: 'Unipi' },
        create: { name: 'Unipi', slug: 'unipi' },
      }),
      prisma.tag.upsert({
        where: { slug: 'mahasiswa' },
        update: { name: 'Mahasiswa' },
        create: { name: 'Mahasiswa', slug: 'mahasiswa' },
      }),
      prisma.tag.upsert({
        where: { slug: 'riset' },
        update: { name: 'Riset' },
        create: { name: 'Riset', slug: 'riset' },
      }),
    ]);

    let media = await prisma.media.findFirst({
      where: { url: '/uploads/demo-thumbnail.jpg' },
    });

    if (!media) {
      media = await prisma.media.create({
        data: {
          filename: 'demo-thumbnail.jpg',
          url: '/uploads/demo-thumbnail.jpg',
          mimeType: 'image/jpeg',
          size: 123456,
        },
      });
    }

    await prisma.article.upsert({
      where: { slug: 'selamat-datang-cms-unipi' },
      update: {
        title: 'Selamat Datang di CMS Unipi',
        excerpt: 'Artikel publik contoh untuk pengujian Postman dan Swagger.',
        content:
          '<p>Ini artikel contoh yang sudah dipublish dan bisa dibaca publik.</p>',
        status: ArticleStatus.PUBLISHED,
        publishedAt: new Date('2026-04-28T08:00:00.000Z'),
        authorId: admin.id,
        categoryId: categories[0].id,
        thumbnailId: media.id,
        tags: {
          set: [{ id: tags[0].id }, { id: tags[1].id }],
        },
      },
      create: {
        title: 'Selamat Datang di CMS Unipi',
        slug: 'selamat-datang-cms-unipi',
        excerpt: 'Artikel publik contoh untuk pengujian Postman dan Swagger.',
        content:
          '<p>Ini artikel contoh yang sudah dipublish dan bisa dibaca publik.</p>',
        status: ArticleStatus.PUBLISHED,
        publishedAt: new Date('2026-04-28T08:00:00.000Z'),
        authorId: admin.id,
        categoryId: categories[0].id,
        thumbnailId: media.id,
        tags: {
          connect: [{ id: tags[0].id }, { id: tags[1].id }],
        },
      },
    });

    await prisma.article.upsert({
      where: { slug: 'draft-artikel-mahasiswa' },
      update: {
        title: 'Draft Artikel Mahasiswa',
        excerpt: 'Draft milik author untuk menguji akses privat.',
        content: '<p>Draft ini hanya bisa dilihat author pemilik atau admin.</p>',
        status: ArticleStatus.DRAFT,
        publishedAt: null,
        authorId: author.id,
        categoryId: categories[0].id,
        thumbnailId: media.id,
        tags: {
          set: [{ id: tags[1].id }],
        },
      },
      create: {
        title: 'Draft Artikel Mahasiswa',
        slug: 'draft-artikel-mahasiswa',
        excerpt: 'Draft milik author untuk menguji akses privat.',
        content: '<p>Draft ini hanya bisa dilihat author pemilik atau admin.</p>',
        status: ArticleStatus.DRAFT,
        authorId: author.id,
        categoryId: categories[0].id,
        thumbnailId: media.id,
        tags: {
          connect: [{ id: tags[1].id }],
        },
      },
    });

    await prisma.article.upsert({
      where: { slug: 'artikel-menunggu-review' },
      update: {
        title: 'Artikel Menunggu Review',
        excerpt: 'Contoh artikel yang sudah disubmit author ke editor.',
        content: '<p>Status review cocok untuk tes workflow author dan admin.</p>',
        status: ArticleStatus.REVIEW,
        publishedAt: null,
        authorId: author.id,
        categoryId: categories[1].id,
        thumbnailId: media.id,
        tags: {
          set: [{ id: tags[2].id }],
        },
      },
      create: {
        title: 'Artikel Menunggu Review',
        slug: 'artikel-menunggu-review',
        excerpt: 'Contoh artikel yang sudah disubmit author ke editor.',
        content: '<p>Status review cocok untuk tes workflow author dan admin.</p>',
        status: ArticleStatus.REVIEW,
        authorId: author.id,
        categoryId: categories[1].id,
        thumbnailId: media.id,
        tags: {
          connect: [{ id: tags[2].id }],
        },
      },
    });

    console.log('Seed completed');
    console.log('Admin  : admin.cms@example.com / Admin123!');
    console.log('Author : author.cms@example.com / Author123!');
  } finally {
    await prisma.$disconnect();
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
