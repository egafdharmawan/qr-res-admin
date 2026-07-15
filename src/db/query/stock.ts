import { db } from "../index";
import { menuItems, categories } from "../schema";
import { eq, like, and } from "drizzle-orm";

export async function getStockCatalog(searchQuery?: string) {
  return await db.query.categories.findMany({
    orderBy: (categories, { asc }) => [asc(categories.displayOrder)],
    with: {
      menuItems: {
        where: searchQuery ? like(menuItems.name, `%${searchQuery}%`) : undefined,
        orderBy: (menuItems, { desc }) => [desc(menuItems.createdAt)],
        with: {
          category: true,
        },
      },
    },
  });
}