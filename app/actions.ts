'use server'
import { eq } from 'drizzle-orm'
import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { db } from '@/db'
import { items } from '@/db/schema'

export async function createItem(formData: FormData) {
  const title = String(formData.get('title'))
  const description = String(formData.get('description'))

  await db.insert(items).values({ title, description })

  revalidatePath('/')
  redirect('/')
}

export async function updateItem(id: number, formData: FormData) {
  const title = String(formData.get('title'))
  const description = String(formData.get('description'))

  await db.update(items).set({ title, description }).where(eq(items.id, id))

  revalidatePath('/')
  revalidatePath(`/items/${id}`)
  redirect(`/items/${id}`)
}

export async function deleteItem(id: number) {
  await db.delete(items).where(eq(items.id, id))

  revalidatePath('/')
  redirect('/')
}
