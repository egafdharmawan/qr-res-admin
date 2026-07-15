import { db } from "../index";
import { menuItems, categories } from "../schema";
import { eq, like, asc, desc } from "drizzle-orm";

export async function getMenuCatalog(searchQuery?: string) {
  // 1. Fetch flat list using clear explicit SQL joins
  const rawRows = await db
    .select({
      category: {
        id: categories.id,
        name: categories.name,
        displayOrder: categories.displayOrder,
      },
      menuItem: {
        id: menuItems.id,
        categoryId: menuItems.categoryId,
        name: menuItems.name,
        description: menuItems.description,
        price: menuItems.price,
        imageUrl: menuItems.imageUrl,
        isActive: menuItems.isActive,
        stock: menuItems.stock,
        createdAt: menuItems.createdAt,
      },
    })
    .from(categories)
    .leftJoin(menuItems, eq(categories.id, menuItems.categoryId))
    .where(searchQuery ? like(menuItems.name, `%${searchQuery}%`) : undefined)
    .orderBy(asc(categories.displayOrder), desc(menuItems.createdAt));

  // 2. Reduce flat database rows into the structural layout your layout UI expects
  const categoryMap: Record<number, any> = {};

  for (const row of rawRows) {
    const catId = row.category.id;

    if (!categoryMap[catId]) {
      categoryMap[catId] = {
        ...row.category,
        menuItems: [],
      };
    }

    // Only append menu items if they exist (handles empty categories safely)
    if (row.menuItem && row.menuItem.id !== null) {
      categoryMap[catId].menuItems.push({
        ...row.menuItem,
        category: { ...row.category },
      });
    }
  }

  return Object.values(categoryMap);
}

export async function getPlainCategories() {
  return await db
    .select()
    .from(categories)
    .orderBy(asc(categories.displayOrder));
}