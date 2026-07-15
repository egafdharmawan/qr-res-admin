"use server";

import { db } from "@/db";
import { menuItems } from "@/db/schema";
import { eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";

export async function updatePriceAndStock(
  id: number,
  payload: {
    price: number;
    stock: number;
  }
) {
  try {
    // 1. Force explicit sanitization and type casting to ensure it matches SQLite layout schema
    const cleanPrice = Number(payload.price);
    const cleanStock = Number(payload.stock);

    if (isNaN(cleanPrice) || isNaN(cleanStock)) {
      throw new Error("Invalid pricing or stock numeric inputs provided.");
    }

    // 2. Auto-deactivate item rule if stock hits absolute zero limits
    const shouldBeActive = cleanStock > 0;

    // 3. Perform the atomic update mutation ledger block
    const result = await db
      .update(menuItems)
      .set({
        price: cleanPrice,
        stock: cleanStock,
        isActive: shouldBeActive,
      })
      .where(eq(menuItems.id, id));

    // 4. Purge cache layers to sync rendering pipelines instantly
    revalidatePath("/stock");
    revalidatePath("/menu"); // Purge menu page cache too since isActive changes

    return { success: true };
  } catch (error: any) {
    console.error("❌ Failed to update inventory metrics:", error);
    // Throwing an explicit string error ensures your client catch-block receives it clearly
    throw new Error(error?.message || "Database execution failed.");
  }
}