"use server";

import { db } from "@/db";
import { menuItems } from "@/db/schema";
import { eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";

export async function createMenuItem(formData: {
  categoryId: number;
  name: string;
  description: string;
  price: number;
  imageUrl?: string;
}) {
  await db.insert(menuItems).values({
    categoryId: formData.categoryId,
    name: formData.name,
    description: formData.description,
    price: formData.price,
    imageUrl: formData.imageUrl || null,
    isActive: true,
  });

  revalidatePath("/menu");
}

export async function updateMenuItem(
  id: number,
  formData: {
    categoryId: number;
    name: string;
    description: string;
    price: number;
    imageUrl?: string;
  }
) {
  await db
    .update(menuItems)
    .set({
      categoryId: formData.categoryId,
      name: formData.name,
      description: formData.description,
      price: formData.price,
      imageUrl: formData.imageUrl || null,
    })
    .where(eq(menuItems.id, id));

  revalidatePath("/menu");
}

export async function toggleMenuItemStatus(id: number, currentStatus: boolean) {
  await db
    .update(menuItems)
    .set({ isActive: !currentStatus })
    .where(eq(menuItems.id, id));

  revalidatePath("/menu");
}

export async function deleteMenuItem(id: number) {
  await db.delete(menuItems).where(eq(menuItems.id, id));
  revalidatePath("/menu");
}