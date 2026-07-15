import { sqliteTable, text, integer, real } from "drizzle-orm/sqlite-core";
import { sql, relations } from "drizzle-orm";

// 1. TABLES MANAGEMENT
export const restaurantTables = sqliteTable("restaurant_tables", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  tableNumber: text("table_number").notNull().unique(),
  status: text("status", { enum: ["empty", "occupied"] }).notNull().default("empty"),
  isActive: integer("is_active", { mode: "boolean" }).notNull().default(true),
  createdAt: text("created_at").default(sql`(CURRENT_TIMESTAMP)`),
});

// 2. MENU CATEGORIES
export const categories = sqliteTable("categories", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  name: text("name").notNull().unique(), // e.g., "Main Course", "Beverages", "Dessert"
  displayOrder: integer("display_order").default(0).notNull(),
});

// 3. MENU ITEMS (PRICE & STOCK MANAGEMENT)
export const menuItems = sqliteTable("menu_items", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  categoryId: integer("category_id")
    .notNull()
    .references(() => categories.id),
  name: text("name").notNull(),
  description: text("description").notNull(),
  price: real("price").notNull(),
  imageUrl: text("image_url"),
  isActive: integer("is_active", { mode: "boolean" }).notNull().default(true),
  stock: integer("stock").notNull().default(0),
  createdAt: text("created_at").default(sql`(CURRENT_TIMESTAMP)`),
});

// 4. ORDERS MASTER
export const orders = sqliteTable("orders", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  tableId: integer("table_id")
    .notNull()
    .references(() => restaurantTables.id, { onDelete: "restrict" }),
  sessionToken: text("session_token").notNull(), // Generated uuid on client localstorage to secure order visibility
  totalAmount: real("total_amount").notNull(),
  orderStatus: text("order_status", { 
    enum: ["pending", "processing", "completed", "cancelled"] 
  }).default("pending").notNull(),
  paymentStatus: text("payment_status", { 
    enum: ["unpaid", "paid", "expired"] 
  }).default("unpaid").notNull(),
  
  // Xendit External Mappings
  externalId: text("external_id").notNull().unique(), // Unique string passed to Xendit invoice/VA request
  xenditInvoiceUrl: text("xendit_invoice_url"), // URL if using Xendit checkout link framework
  paymentMethod: text("payment_method"), // e.g., "MANDIRI", "BNI", "QRIS"
  
  createdAt: text("created_at").default(sql`CURRENT_TIMESTAMP`).notNull(),
  updatedAt: text("updated_at").default(sql`CURRENT_TIMESTAMP`).notNull(),
});

// 5. ORDER LINE ITEMS
export const orderItems = sqliteTable("order_items", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  orderId: integer("order_id")
    .notNull()
    .references(() => orders.id, { onDelete: "cascade" }),
  menuItemId: integer("menu_item_id")
    .notNull()
    .references(() => menuItems.id, { onDelete: "restrict" }),
  quantity: integer("quantity").notNull(),
  priceAtOrder: real("price_at_order").notNull(), // Preserves historic menu pricing at time of sale
  notes: text("notes"), // e.g., "Less sugar", "No onions"
});

export const categoriesRelations = relations(categories, ({ many }) => ({
    menuItems: many(menuItems),
  }));
  
  export const menuItemsRelations = relations(menuItems, ({ one, many }) => ({
    category: one(categories, {
      fields: [menuItems.categoryId],
      references: [categories.id],
    }),
    orderItems: many(orderItems),
  }));
  
  export const restaurantTablesRelations = relations(restaurantTables, ({ many }) => ({
    orders: many(orders),
  }));
  
  export const ordersRelations = relations(orders, ({ one, many }) => ({
    table: one(restaurantTables, {
      fields: [orders.tableId],
      references: [restaurantTables.id],
    }),
    orderItems: many(orderItems),
  }));
  
  export const orderItemsRelations = relations(orderItems, ({ one }) => ({
    order: one(orders, {
      fields: [orderItems.orderId],
      references: [orders.id],
    }),
    menuItem: one(menuItems, {
      fields: [orderItems.menuItemId],
      references: [menuItems.id],
    }),
  }));