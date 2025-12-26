import { PrismaClient } from '@prisma/client';
import { hashPassword } from '../lib/auth';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting seed...');

  // Create admin user
  const adminEmail = process.env.ADMIN_EMAIL || 'admin@scpncq.re';
  const adminPassword = process.env.ADMIN_PASSWORD || 'admin123';

  const existingAdmin = await prisma.user.findUnique({
    where: { email: adminEmail },
  });

  if (!existingAdmin) {
    const hashedPassword = await hashPassword(adminPassword);
    await prisma.user.create({
      data: {
        email: adminEmail,
        password: hashedPassword,
        role: 'ADMIN',
        emailVerified: true,
      },
    });
    console.log(`✅ Admin user created: ${adminEmail}`);
  }

  // Create shipping zones
  const reunionZone = await prisma.shippingZone.upsert({
    where: { id: 'reunion' },
    update: {},
    create: {
      id: 'reunion',
      name: 'La Réunion',
      countries: ['RE'],
      rates: {
        create: [
          {
            name: 'Standard',
            price: 0,
            estimatedDays: '2-3 jours',
          },
        ],
      },
    },
  });

  const franceZone = await prisma.shippingZone.upsert({
    where: { id: 'france' },
    update: {},
    create: {
      id: 'france',
      name: 'France métropolitaine',
      countries: ['FR'],
      rates: {
        create: [
          {
            name: 'Standard',
            price: 8.90,
            estimatedDays: '3-5 jours',
          },
          {
            name: 'Express',
            price: 15.90,
            estimatedDays: '1-2 jours',
          },
        ],
      },
    },
  });

  // Create products
  const products = [
    {
      name: 'T-Shirt SCPNCQ Classic',
      slug: 'tshirt-scpncq-classic',
      description: 'Le t-shirt emblématique de la marque SCPNCQ. Coupe moderne et confortable, parfait pour exprimer votre style streetwear au quotidien.',
      price: 29.99,
      images: [
        'https://images.pexels.com/photos/1040945/pexels-photo-1040945.jpeg',
        'https://images.pexels.com/photos/1449824/pexels-photo-1449824.jpeg',
      ],
      category: 'T-Shirts',
      collection: 'Essentials',
      variants: [
        { size: 'S', color: 'Noir', colorCode: '#000000', stock: 10, sku: 'SCPNCQ-TS-001-S-BK' },
        { size: 'M', color: 'Noir', colorCode: '#000000', stock: 15, sku: 'SCPNCQ-TS-001-M-BK' },
        { size: 'L', color: 'Noir', colorCode: '#000000', stock: 12, sku: 'SCPNCQ-TS-001-L-BK' },
        { size: 'S', color: 'Blanc', colorCode: '#FFFFFF', stock: 8, sku: 'SCPNCQ-TS-001-S-WH' },
        { size: 'M', color: 'Blanc', colorCode: '#FFFFFF', stock: 10, sku: 'SCPNCQ-TS-001-M-WH' },
        { size: 'L', color: 'Blanc', colorCode: '#FFFFFF', stock: 6, sku: 'SCPNCQ-TS-001-L-WH' },
      ],
    },
    {
      name: 'Hoodie Street Culture',
      slug: 'hoodie-street-culture',
      description: 'Hoodie premium de la collection Street Culture. Matière douce et chaude, parfait pour les soirées fraîches de La Réunion.',
      price: 59.99,
      images: [
        'https://images.pexels.com/photos/1449824/pexels-photo-1449824.jpeg',
        'https://images.pexels.com/photos/1040945/pexels-photo-1040945.jpeg',
      ],
      category: 'Hoodies',
      collection: 'Street Culture',
      variants: [
        { size: 'M', color: 'Noir', colorCode: '#000000', stock: 5, sku: 'SCPNCQ-HD-002-M-BK' },
        { size: 'L', color: 'Noir', colorCode: '#000000', stock: 8, sku: 'SCPNCQ-HD-002-L-BK' },
        { size: 'XL', color: 'Noir', colorCode: '#000000', stock: 3, sku: 'SCPNCQ-HD-002-XL-BK' },
        { size: 'M', color: 'Marine', colorCode: '#1e3a8a', stock: 4, sku: 'SCPNCQ-HD-002-M-NV' },
        { size: 'L', color: 'Marine', colorCode: '#1e3a8a', stock: 6, sku: 'SCPNCQ-HD-002-L-NV' },
      ],
    },
    {
      name: 'T-Shirt Limited Edition',
      slug: 'tshirt-limited-edition',
      description: 'Édition limitée exclusive SCPNCQ. Design unique, quantité limitée. Pour les vrais connaisseurs du streetwear réunionnais.',
      price: 39.99,
      images: [
        'https://images.pexels.com/photos/1040881/pexels-photo-1040881.jpeg',
        'https://images.pexels.com/photos/1040945/pexels-photo-1040945.jpeg',
      ],
      category: 'T-Shirts',
      collection: 'Limited Edition',
      variants: [
        { size: 'S', color: 'Noir', colorCode: '#000000', stock: 2, sku: 'SCPNCQ-TS-003-S-BK' },
        { size: 'M', color: 'Noir', colorCode: '#000000', stock: 3, sku: 'SCPNCQ-TS-003-M-BK' },
        { size: 'L', color: 'Noir', colorCode: '#000000', stock: 1, sku: 'SCPNCQ-TS-003-L-BK' },
      ],
    },
    {
      name: 'Sweat SCPNCQ Motivation',
      slug: 'sweat-scpncq-motivation',
      description: 'Sweat de la collection Motivation. Message inspirant, confort optimal. Pour ceux qui n\'abandonnent jamais.',
      price: 49.99,
      images: [
        'https://images.pexels.com/photos/1449824/pexels-photo-1449824.jpeg',
      ],
      category: 'Sweats',
      collection: 'Essentials',
      variants: [
        { size: 'M', color: 'Gris', colorCode: '#6b7280', stock: 7, sku: 'SCPNCQ-SW-004-M-GR' },
        { size: 'L', color: 'Gris', colorCode: '#6b7280', stock: 5, sku: 'SCPNCQ-SW-004-L-GR' },
        { size: 'XL', color: 'Gris', colorCode: '#6b7280', stock: 3, sku: 'SCPNCQ-SW-004-XL-GR' },
      ],
    },
    {
      name: 'T-Shirt SCPNCQ Solidarité',
      slug: 'tshirt-scpncq-solidarite',
      description: 'T-shirt de la collection Solidarité. Unis par nos différences, forts ensemble. Message d\'unité et de partage.',
      price: 32.99,
      images: [
        'https://images.pexels.com/photos/1040945/pexels-photo-1040945.jpeg',
      ],
      category: 'T-Shirts',
      collection: 'Street Culture',
      variants: [
        { size: 'S', color: 'Blanc', colorCode: '#FFFFFF', stock: 8, sku: 'SCPNCQ-TS-005-S-WH' },
        { size: 'M', color: 'Blanc', colorCode: '#FFFFFF', stock: 6, sku: 'SCPNCQ-TS-005-M-WH' },
        { size: 'L', color: 'Blanc', colorCode: '#FFFFFF', stock: 4, sku: 'SCPNCQ-TS-005-L-WH' },
        { size: 'S', color: 'Rouge', colorCode: '#dc2626', stock: 5, sku: 'SCPNCQ-TS-005-S-RD' },
        { size: 'M', color: 'Rouge', colorCode: '#dc2626', stock: 3, sku: 'SCPNCQ-TS-005-M-RD' },
      ],
    },
  ];

  for (const productData of products) {
    const { variants, ...product } = productData;
    
    const createdProduct = await prisma.product.upsert({
      where: { slug: product.slug },
      update: product,
      create: product,
    });

    // Create variants
    for (const variant of variants) {
      await prisma.productVariant.upsert({
        where: { sku: variant.sku },
        update: { ...variant, productId: createdProduct.id },
        create: { ...variant, productId: createdProduct.id },
      });
    }

    console.log(`✅ Product created: ${product.name}`);
  }

  // Create promo codes
  await prisma.promoCode.upsert({
    where: { code: 'WELCOME10' },
    update: {},
    create: {
      code: 'WELCOME10',
      description: 'Remise de bienvenue 10%',
      discountType: 'percentage',
      discountValue: 10,
      minAmount: 30,
      maxUses: 100,
      validFrom: new Date(),
      validTo: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // 30 days
    },
  });

  console.log('🎉 Seed completed successfully!');
}

main()
  .catch((e) => {
    console.error('❌ Seed failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });