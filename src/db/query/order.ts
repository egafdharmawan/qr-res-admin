import { db } from "../index";
import { orders, restaurantTables, orderItems, menuItems } from "../schema";
import { eq, like, and, desc } from "drizzle-orm";

export async function getOrderCatalog(filters?: {
  search?: string;
  orderStatus?: string;
  paymentStatus?: string;
}) {
  const conditions = [];

  if (filters?.search) {
    conditions.push(like(orders.externalId, `%${filters.search}%`));
  }
  if (filters?.orderStatus && filters.orderStatus !== "ALL") {
    conditions.push(eq(orders.orderStatus, filters.orderStatus as any));
  }
  if (filters?.paymentStatus && filters.paymentStatus !== "ALL") {
    conditions.push(eq(orders.paymentStatus, filters.paymentStatus as any));
  }

  return await db.query.orders.findMany({
    where: conditions.length > 0 ? and(...conditions) : undefined,
    orderBy: [desc(orders.createdAt)],
    with: {
      table: true,
      orderItems: {
        with: {
          menuItem: true,
        },
      },
    },
  });
}