import { db } from "../index";
import { restaurantTables, categories, menuItems, orders, orderItems } from "../schema";
import { v4 as uuidv4 } from "uuid";
import { eq } from "drizzle-orm";

async function main() {
  console.log("⏳ Starting database seeding sequence...");

  // 1. Clean out existing records safely (Order matters for foreign keys!)
  console.log("🧹 Clearing old transactional logs...");
  try {
    // Drop sub-child dependents first
    await db.delete(orderItems);
    await db.delete(orders);
    
    // Drop catalog and layout infrastructure next
    await db.delete(menuItems);
    await db.delete(categories);
    await db.delete(restaurantTables);
    console.log("✅ Database cleared safely. No constraints broken.");
  } catch (error) {
    console.error("❌ Failed to clear tables safely:", error);
    process.exit(1);
  }

  // 2. Insert 10 Restaurant Tables
  console.log("🪑 Seeding operational restaurant tables...");
  const tablesData = Array.from({ length: 10 }, (_, i) => ({
    tableNumber: `Table ${String(i + 1).padStart(2, "0")}`,
    status: (i === 2 || i === 5 ? "occupied" : "empty") as "occupied" | "empty",
  }));
  
  const seededTables = await db.insert(restaurantTables).values(tablesData).returning();

  // 3. Insert Menu Categories
  console.log("📂 Seeding menu categories...");
  const seededCategories = await db.insert(categories).values([
    { name: "Main Course", displayOrder: 1 },
    { name: "Beverages", displayOrder: 2 },
    { name: "Dessert & Snacks", displayOrder: 3 },
  ]).returning();

  const foodCatId = seededCategories[0].id;
  const drinkCatId = seededCategories[1].id;
  const dessertCatId = seededCategories[2].id;

  // 4. Insert Menu Items with realistic IDR pricing and active stock levels
  console.log("🍳 Seeding menu items catalogs...");
  const menuItemsData = [
    // Mains
    { categoryId: foodCatId, name: "Nasi Goreng Wagyu", description: "Indonesian fried rice with premium tender wagyu cubes and egg", price: 85000, imageUrl: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=400", stock: 35, isActive: true },
    { categoryId: foodCatId, name: "Mie Ayam Jamur Truffle", description: "Hand-pulled noodles topped with savory minced chicken, seasoned mushrooms, and truffle oil infusion", price: 68000, imageUrl: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=400", stock: 25, isActive: true },
    { categoryId: foodCatId, name: "Ayam Bakar Taliwang", description: "Spicy grilled chicken served with authentic plecing kangkung side", price: 75000, imageUrl: "https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?w=400", stock: 20, isActive: true },
    { categoryId: foodCatId, name: "Beef Rendang Bowl", description: "Slow-cooked caramelized beef shank curry over warm jasmine rice", price: 92000, imageUrl: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400", stock: 15, isActive: true },
    // Drinks
    { categoryId: drinkCatId, name: "Es Kopi Susu Aren", description: "Signature iced espresso blend with natural organic palm sugar sweetener and fresh milk", price: 28000, imageUrl: "https://images.unsplash.com/photo-1517701604599-bb29b565090c?w=400", stock: 100, isActive: true },
    { categoryId: drinkCatId, name: "Iced Lychee Tea", description: "Brewed black tea base shaken with pure sweet lychee syrup juices", price: 25000, imageUrl: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=400", stock: 80, isActive: true },
    { categoryId: drinkCatId, name: "Matcha Latte Espresso", description: "Layered ceremonial stone-ground Uji matcha, fresh cream milk, and shot of espresso", price: 38000, imageUrl: "https://images.unsplash.com/photo-1536256263959-770b48d82b0a?w=400", stock: 40, isActive: true },
    // Desserts
    { categoryId: dessertCatId, name: "Pisang Goreng Pasir", description: "Crispy battered traditional banana fritters topped with grated cheese and chocolate drizzle", price: 32000, imageUrl: "https://images.unsplash.com/photo-1551024601-bec78aea704b?w=400", stock: 30, isActive: true },
    { categoryId: dessertCatId, name: "Klepon Cake Slice", description: "Pandan sponge layer cake layered with fresh coconut flakes and liquid brown sugar", price: 42000, imageUrl: "https://images.unsplash.com/photo-1587314168485-3236d6710814?w=400", stock: 12, isActive: true },
  ];

  const seededMenuItems = await db.insert(menuItems).values(menuItemsData).returning();

  // 5. Generate 65 Historic Order Logs spread across timestamps
  console.log("📊 Compiling historical order records (65 orders)...");
  
  const paymentStatuses = ["paid", "paid", "paid", "paid", "unpaid", "expired"];
  const paymentMethods = ["MANDIRI_VA", "BNI_VA", "BRI_VA", "QRIS"];
  const customNotes = ["No spicy", "Extra ice please", "Make it fast", "", "", "", "Sauce on the side", ""];

  const now = new Date();

  for (let i = 0; i < 65; i++) {
    const randomTable = seededTables[Math.floor(Math.random() * seededTables.length)];
    const paymentStatus = paymentStatuses[Math.floor(Math.random() * paymentStatuses.length)] as "paid" | "unpaid" | "expired";
    
    let orderStatus: "pending" | "processing" | "completed" | "cancelled" = "completed";
    if (paymentStatus === "unpaid") {
      orderStatus = Math.random() > 0.5 ? "pending" : "processing";
    } else if (paymentStatus === "expired") {
      orderStatus = "cancelled";
    }

    const paymentMethod = paymentStatus === "paid" ? paymentMethods[Math.floor(Math.random() * paymentMethods.length)] : null;
    const createdDate = new Date(now.getTime() - Math.floor(Math.random() * 24 * 60 * 60 * 1000));
    
    const [insertedOrder] = await db.insert(orders).values({
      tableId: randomTable.id,
      sessionToken: uuidv4(),
      totalAmount: 0, 
      orderStatus,
      paymentStatus,
      externalId: `ORD-${createdDate.getFullYear()}${String(createdDate.getMonth() + 1).padStart(2, "0")}${String(createdDate.getDate()).padStart(2, "0")}-${String(i + 1).padStart(3, "0")}`,
      paymentMethod,
      xenditInvoiceUrl: paymentStatus === "unpaid" ? "https://checkout.xendit.co/v2/invoice-mock" : null,
      createdAt: createdDate.toISOString(),
      updatedAt: createdDate.toISOString(),
    }).returning();

    const itemsCount = Math.floor(Math.random() * 4) + 1;
    let computedTotal = 0;

    for (let j = 0; j < itemsCount; j++) {
      const randomMenuItem = seededMenuItems[Math.floor(Math.random() * seededMenuItems.length)];
      const itemQty = Math.floor(Math.random() * 3) + 1;
      const itemCost = randomMenuItem.price * itemQty;
      computedTotal += itemCost;

      await db.insert(orderItems).values({
        orderId: insertedOrder.id,
        menuItemId: randomMenuItem.id,
        quantity: itemQty,
        priceAtOrder: randomMenuItem.price,
        notes: customNotes[Math.floor(Math.random() * customNotes.length)] || null,
      });
    }

    await db.update(orders)
      .set({ totalAmount: computedTotal })
      .where(eq(orders.id, insertedOrder.id));
  }

  console.log("🎉 Database seeding completed successfully! Ready for launch.");
  process.exit(0);
}

main().catch((err) => {
  console.error("❌ Seeding sequence crashed critically:", err);
  process.exit(1);
});