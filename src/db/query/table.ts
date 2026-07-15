import { db } from "../index";
import { restaurantTables, orders } from "../schema";
import { eq, like, and, desc } from "drizzle-orm";

export async function getTableCatalog(searchQuery?: string) {
  return await db.query.restaurantTables.findMany({
    where: searchQuery ? like(restaurantTables.tableNumber, `%${searchQuery}%`) : undefined,
    orderBy: (restaurantTables, { asc }) => [asc(restaurantTables.tableNumber)],
  });
}

export async function getTableOrderHistory(tableId: number) {
  return await db.query.orders.findMany({
    where: eq(orders.tableId, tableId),
    orderBy: [desc(orders.createdAt)],
    with: {
      orderItems: {
        with: {
          menuItem: true
        }
      }
    }
  });
}