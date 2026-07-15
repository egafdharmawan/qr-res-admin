"use server";

import { db } from "@/db";
import { restaurantTables } from "@/db/schema";
import { getTableOrderHistory } from "@/db/query/table";
import { eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";

/**
 * 1. Creates a new restaurant table entry in the database ecosystem.
 */
export async function createRestaurantTable(tableNumber: string) {
  try {
    if (!tableNumber.trim()) {
      throw new Error("Table identification cannot be empty.");
    }

    await db.insert(restaurantTables).values({
      tableNumber: tableNumber.trim(),
      status: "empty",
      isActive: true,
    });

    revalidatePath("/tables");
    return { success: true };
  } catch (err: any) {
    console.error("❌ Failed to create table:", err);
    throw new Error(err?.message || "Failed to establish table allocation entry.");
  }
}

/**
 * 2. Toggles the soft operational availability status of a table.
 */
export async function toggleTableAvailability(id: number, currentStatus: boolean) {
  try {
    await db
      .update(restaurantTables)
      .set({ isActive: !currentStatus })
      .where(eq(restaurantTables.id, id));

    revalidatePath("/tables");
    return { success: true };
  } catch (err: any) {
    console.error("❌ Failed to toggle table status:", err);
    throw new Error("Failed to alter destination table operational status.");
  }
}

/**
 * 3. Adjusts live table occupancy (e.g., empty vs occupied).
 */
export async function updateTableStatus(id: number, status: "empty" | "occupied") {
  try {
    await db
      .update(restaurantTables)
      .set({ status })
      .where(eq(restaurantTables.id, id));

    revalidatePath("/tables");
    return { success: true };
  } catch (err: any) {
    console.error("❌ Failed to update table occupancy status:", err);
    throw new Error("Failed to clear table occupancy state parameters.");
  }
}

/**
 * 4. Proxies direct database queries across the Server Component network 
 * boundary to prevent browser 'isTTY' runtime errors.
 */
export async function fetchTableOrderHistory(tableId: number) {
  try {
    return await getTableOrderHistory(tableId);
  } catch (err) {
    console.error("❌ Failed to pull table log indexes via server action:", err);
    return [];
  }
}