import { db } from "../index";
import { orders, orderItems, menuItems, restaurantTables } from "../schema";
import { eq, sql, desc } from "drizzle-orm";

export async function getDashboardAnalyticsMetrics() {
  // 1. Direct Summary Numbers (Gross Revenue, Total Completed Orders, Average Order Value)
  const [summary] = await db
    .select({
      grossRevenue: sql<number>`COALESCE(SUM(${orders.totalAmount}), 0)`,
      totalCompleted: sql<number>`COUNT(CASE WHEN ${orders.orderStatus} = 'completed' THEN 1 END)`,
      averageValue: sql<number>`COALESCE(AVG(${orders.totalAmount}), 0)`
    })
    .from(orders)
    .where(eq(orders.paymentStatus, "paid"));

  // 2. Chart 1: Hourly Transaction Volume Trends (Peak Hours)
  const hourlyTrends = await db
    .select({
      hour: sql<string>`strftime('%H:00', ${orders.createdAt})`,
      orderCount: sql<number>`COUNT(*)`,
      revenue: sql<number>`SUM(${orders.totalAmount})`
    })
    .from(orders)
    .where(eq(orders.paymentStatus, "paid"))
    .groupBy(sql`strftime('%H', ${orders.createdAt})`)
    .orderBy(sql`strftime('%H', ${orders.createdAt})`);

  // 3. Chart 2: Top Selling Menu Catalog Products (Volume & Profit Contribution)
  const topSellingItems = await db
    .select({
      name: menuItems.name,
      unitsSold: sql<number>`SUM(${orderItems.quantity})`,
      totalRevenue: sql<number>`SUM(${orderItems.quantity} * ${orderItems.priceAtOrder})`
    })
    .from(orderItems)
    .innerJoin(menuItems, eq(orderItems.menuItemId, menuItems.id))
    .innerJoin(orders, eq(orderItems.orderId, orders.id))
    .where(eq(orders.paymentStatus, "paid"))
    .groupBy(menuItems.id)
    .orderBy(desc(sql`SUM(${orderItems.quantity})`))
    .limit(5);

  // 4. Chart 3: Table Efficiency & Utilization Matrix
  const tableUtilization = await db
    .select({
      tableNumber: restaurantTables.tableNumber,
      sessionCount: sql<number>`COUNT(${orders.id})`,
      revenueGenerated: sql<number>`SUM(${orders.totalAmount})`
    })
    .from(orders)
    .innerJoin(restaurantTables, eq(orders.tableId, restaurantTables.id))
    .where(eq(orders.paymentStatus, "paid"))
    .groupBy(restaurantTables.id)
    .orderBy(desc(sql`SUM(${orders.totalAmount})`));

  // 5. Chart 4: Payment Channels Settlement Ratios (Xendit Settlement Channels)
  const paymentMethodsDistribution = await db
    .select({
      method: sql<string>`COALESCE(${orders.paymentMethod}, 'QRIS')`,
      count: sql<number>`COUNT(*)`,
      value: sql<number>`SUM(${orders.totalAmount})`
    })
    .from(orders)
    .where(eq(orders.paymentStatus, "paid"))
    .groupBy(orders.paymentMethod);

  // 6. Chart 5: Operational Fulfillment Processing Backlogs
  const orderFulfillmentStatus = await db
    .select({
      status: orders.orderStatus,
      count: sql<number>`COUNT(*)`
    })
    .from(orders)
    .groupBy(orders.orderStatus);

  // 7. Data Grid Table: Recent Active Unpaid Transaction Ledger
  const openOrderLedger = await db.query.orders.findMany({
    orderBy: [desc(orders.createdAt)],
    limit: 8,
    with: {
      table: true,
      orderItems: {
        with: {
          menuItem: true
        }
      }
    }
  });

  return {
    metrics: {
      grossRevenue: summary?.grossRevenue || 0,
      totalOrders: summary?.totalCompleted || 0,
      averageOrderValue: summary?.averageValue || 0
    },
    charts: {
      hourlyTrends,
      topSellingItems,
      tableUtilization,
      paymentMethodsDistribution,
      orderFulfillmentStatus
    },
    tableLedger: openOrderLedger
  };
}