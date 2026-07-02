import { PrismaClient } from '@prisma/client';
import { mockProducts } from '../src/lib/mockProducts';

const prisma = new PrismaClient();

async function main() {
  console.log("Starting seeding...");
  for (const product of mockProducts) {
    await prisma.product.upsert({
      where: { id: product.id },
      update: {
        name: product.name,
        description: product.description,
        price: product.price,
        mrp: product.mrp,
        category: product.category,
        brand: product.brand,
        images: product.images,
        rating: product.rating,
        stock: product.stock,
        specs: product.specs,
      },
      create: {
        id: product.id,
        name: product.name,
        description: product.description,
        price: product.price,
        mrp: product.mrp,
        category: product.category,
        brand: product.brand,
        images: product.images,
        rating: product.rating,
        stock: product.stock,
        specs: product.specs,
      },
    });
  }
  console.log("Seeding complete!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
