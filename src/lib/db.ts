import { PrismaClient } from '@prisma/client';
import fs from 'fs';
import path from 'path';
import { mockProducts, MockProduct } from './mockProducts';

// Define DB paths for fallback JSON store
const DB_DIR = path.join(process.cwd(), 'data');
const DB_FILE = path.join(DB_DIR, 'db.json');

// Types for local database structure
interface SchemaJSON {
  users: any[];
  products: MockProduct[];
  orders: any[];
  addresses: any[];
}

// Function to read local database
function readLocalDB(): SchemaJSON {
  if (!fs.existsSync(DB_DIR)) {
    fs.mkdirSync(DB_DIR, { recursive: true });
  }

  if (!fs.existsSync(DB_FILE)) {
    const initialData: SchemaJSON = {
      users: [
        {
          id: "usr-admin",
          name: "Test Admin",
          email: "admin@jkart.com",
          password: "$2a$10$wK1Ww8Y55.B9r7t/f1pWou24T.gU0t3gWk323g7U7jM1/PZ/eAfeK", // hashed password123
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        }
      ],
      products: mockProducts,
      orders: [],
      addresses: [],
    };
    fs.writeFileSync(DB_FILE, JSON.stringify(initialData, null, 2), 'utf-8');
    return initialData;
  }

  try {
    const fileContent = fs.readFileSync(DB_FILE, 'utf-8');
    return JSON.parse(fileContent);
  } catch (err) {
    console.error("Failed to read JSON DB, returning empty schema:", err);
    return { users: [], products: mockProducts, orders: [], addresses: [] };
  }
}

// Function to write local database
function writeLocalDB(data: SchemaJSON) {
  try {
    if (!fs.existsSync(DB_DIR)) {
      fs.mkdirSync(DB_DIR, { recursive: true });
    }
    fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2), 'utf-8');
  } catch (err) {
    console.error("Failed to write to JSON DB:", err);
  }
}

// Initialize Prisma
let prismaInstance: PrismaClient | null = null;
if (process.env.DATABASE_URL) {
  try {
    prismaInstance = new PrismaClient();
  } catch (err) {
    console.error("Could not instantiate PrismaClient:", err);
  }
}

// Helper to determine if we should fallback
async function checkPrismaConnected(): Promise<boolean> {
  if (!prismaInstance) return false;
  try {
    // Ping DB with a simple query
    await prismaInstance.$executeRawUnsafe('SELECT 1');
    return true;
  } catch (err) {
    return false;
  }
}

// Transparent DB Wrapper
export const db = {
  prisma: prismaInstance,

  product: {
    findMany: async (args?: {
      where?: {
        category?: string | { in?: string[] } | any;
        brand?: string | { in?: string[] } | any;
        price?: { gte?: number; lte?: number };
        rating?: { gte?: number };
        OR?: any[];
        NOT?: { id?: string } | any;
      };
      orderBy?: Record<string, 'asc' | 'desc'> | any;
      take?: number;
      skip?: number;
    }) => {
      const isConnected = await checkPrismaConnected();
      if (isConnected && prismaInstance) {
        try {
          return await prismaInstance.product.findMany(args as any);
        } catch (err) {
          console.warn("Prisma query failed, falling back to local JSON:", err);
        }
      }

      // Local Fallback Logic
      const local = readLocalDB();
      let results = [...local.products];

      if (args?.where) {
        const where = args.where;
        if (where.category) {
          if (typeof where.category === 'string') {
            results = results.filter(p => p.category.toLowerCase() === where.category.toLowerCase());
          } else if (typeof where.category === 'object' && where.category.in) {
            results = results.filter(p => where.category.in.map((c: string) => c.toLowerCase()).includes(p.category.toLowerCase()));
          }
        }
        if (where.brand) {
          if (typeof where.brand === 'string') {
            results = results.filter(p => p.brand.toLowerCase() === where.brand.toLowerCase());
          } else if (typeof where.brand === 'object' && where.brand.in) {
            results = results.filter(p => where.brand.in.map((b: string) => b.toLowerCase()).includes(p.brand.toLowerCase()));
          }
        }
        if (where.price) {
          const priceFilter = where.price;
          if (priceFilter.gte !== undefined) results = results.filter(p => p.price >= priceFilter.gte!);
          if (priceFilter.lte !== undefined) results = results.filter(p => p.price <= priceFilter.lte!);
        }
        if (where.rating) {
          const ratingFilter = where.rating;
          if (ratingFilter.gte !== undefined) results = results.filter(p => p.rating >= ratingFilter.gte!);
        }
        if (where.NOT) {
          if (where.NOT.id) {
            results = results.filter(p => p.id !== where.NOT.id);
          }
        }
        if (where.OR) {
          const orConditions = where.OR;
          results = results.filter(p => {
            return orConditions.some((cond: any) => {
              // Simple OR check for name and description search
              if (cond.name?.contains) {
                const search = cond.name.contains.toLowerCase();
                return p.name.toLowerCase().includes(search) || p.description.toLowerCase().includes(search);
              }
              if (cond.description?.contains) {
                const search = cond.description.contains.toLowerCase();
                return p.name.toLowerCase().includes(search) || p.description.toLowerCase().includes(search);
              }
              if (cond.category?.contains) {
                return p.category.toLowerCase().includes(cond.category.contains.toLowerCase());
              }
              return false;
            });
          });
        }
      }

      // Sorting
      if (args?.orderBy) {
        const orderBy = args.orderBy;
        if (orderBy.price) {
          results.sort((a, b) => orderBy.price === 'asc' ? a.price - b.price : b.price - a.price);
        } else if (orderBy.rating) {
          results.sort((a, b) => orderBy.rating === 'asc' ? a.rating - b.rating : b.rating - a.rating);
        } else if (orderBy.createdAt) {
          results.sort((a, b) => orderBy.createdAt === 'asc' ? a.id.localeCompare(b.id) : b.id.localeCompare(a.id));
        }
      }

      // Pagination
      const skip = args?.skip || 0;
      const take = args?.take !== undefined ? args.take : results.length;
      return results.slice(skip, skip + take);
    },

    findUnique: async (args: { where: { id: string } }) => {
      const isConnected = await checkPrismaConnected();
      if (isConnected && prismaInstance) {
        try {
          return await prismaInstance.product.findUnique(args as any);
        } catch (err) {
          console.warn("Prisma findUnique failed, falling back to local JSON:", err);
        }
      }
      const local = readLocalDB();
      return local.products.find(p => p.id === args.where.id) || null;
    },

    count: async (args?: { where?: any }) => {
      const isConnected = await checkPrismaConnected();
      if (isConnected && prismaInstance) {
        try {
          return await prismaInstance.product.count(args as any);
        } catch (err) {
          console.warn("Prisma count failed, falling back to local JSON:", err);
        }
      }
      // Simple fallback
      const products = await db.product.findMany(args);
      return products.length;
    }
  },

  user: {
    findUnique: async (args: { where: { email: string } }) => {
      const isConnected = await checkPrismaConnected();
      if (isConnected && prismaInstance) {
        try {
          return await prismaInstance.user.findUnique(args as any);
        } catch (err) {
          console.warn("Prisma user.findUnique failed, falling back to local JSON:", err);
        }
      }
      const local = readLocalDB();
      return local.users.find(u => u.email.toLowerCase() === args.where.email.toLowerCase()) || null;
    },

    findFirst: async (args: { where: { email: string } }) => {
      return db.user.findUnique(args);
    },

    create: async (args: { data: { name: string; email: string; password?: string } }) => {
      const isConnected = await checkPrismaConnected();
      if (isConnected && prismaInstance) {
        try {
          return await prismaInstance.user.create(args as any);
        } catch (err) {
          console.warn("Prisma user.create failed, falling back to local JSON:", err);
        }
      }
      const local = readLocalDB();
      const newUser = {
        id: `usr-${Math.random().toString(36).substr(2, 9)}`,
        name: args.data.name,
        email: args.data.email,
        password: args.data.password || null,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      local.users.push(newUser);
      writeLocalDB(local);
      return newUser;
    }
  },

  order: {
    findMany: async (args: { where: { userId: string }; orderBy?: any }) => {
      const isConnected = await checkPrismaConnected();
      if (isConnected && prismaInstance) {
        try {
          return await prismaInstance.order.findMany(args as any);
        } catch (err) {
          console.warn("Prisma order.findMany failed, falling back to local JSON:", err);
        }
      }
      const local = readLocalDB();
      const orders = local.orders.filter(o => o.userId === args.where.userId);
      orders.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
      return orders;
    },

    findUnique: async (args: { where: { id: string } }) => {
      const isConnected = await checkPrismaConnected();
      if (isConnected && prismaInstance) {
        try {
          return await prismaInstance.order.findUnique(args as any);
        } catch (err) {
          console.warn("Prisma order.findUnique failed, falling back to local JSON:", err);
        }
      }
      const local = readLocalDB();
      return local.orders.find(o => o.id === args.where.id) || null;
    },

    create: async (args: { data: { userId: string; items: any; total: number; status: string } }) => {
      const isConnected = await checkPrismaConnected();
      if (isConnected && prismaInstance) {
        try {
          return await prismaInstance.order.create(args as any);
        } catch (err) {
          console.warn("Prisma order.create failed, falling back to local JSON:", err);
        }
      }
      const local = readLocalDB();
      const newOrder = {
        id: `ord-${Math.floor(100000 + Math.random() * 900000)}`,
        userId: args.data.userId,
        items: args.data.items, // JSON array
        total: args.data.total,
        status: args.data.status,
        createdAt: new Date().toISOString(),
      };
      local.orders.push(newOrder);
      writeLocalDB(local);
      return newOrder;
    }
  },

  address: {
    findMany: async (args: { where: { userId: string } }) => {
      const isConnected = await checkPrismaConnected();
      if (isConnected && prismaInstance) {
        try {
          return await prismaInstance.address.findMany(args as any);
        } catch (err) {
          console.warn("Prisma address.findMany failed, falling back to local JSON:", err);
        }
      }
      const local = readLocalDB();
      return local.addresses.filter(a => a.userId === args.where.userId);
    },

    create: async (args: { data: { userId: string; line1: string; city: string; state: string; pincode: string } }) => {
      const isConnected = await checkPrismaConnected();
      if (isConnected && prismaInstance) {
        try {
          return await prismaInstance.address.create(args as any);
        } catch (err) {
          console.warn("Prisma address.create failed, falling back to local JSON:", err);
        }
      }
      const local = readLocalDB();
      const newAddress = {
        id: `adr-${Math.random().toString(36).substr(2, 9)}`,
        userId: args.data.userId,
        line1: args.data.line1,
        city: args.data.city,
        state: args.data.state,
        pincode: args.data.pincode,
      };
      local.addresses.push(newAddress);
      writeLocalDB(local);
      return newAddress;
    }
  }
};
