'use server'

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
