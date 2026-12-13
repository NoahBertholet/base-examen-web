import { eq } from 'drizzle-orm'
import { notFound } from 'next/navigation'
import { connection } from 'next/server'
import { updateItem } from '@/app/actions'
import ItemForm from '@/components/ItemForm'
import { db } from '@/db'
import { items } from '@/db/schema'

type EditItemPageProps = {
  params: Promise<{ id: string }>
}

export default async function EditItemPage({ params }: EditItemPageProps) {
  await connection()
  const id = Number((await params).id)
  if (!Number.isInteger(id)) notFound()

  const [item] = await db.select().from(items).where(eq(items.id, id))
  if (!item) notFound()

  return (
    <>
      <h1 className="mb-6 text-2xl font-bold">Modifier l’item</h1>
      <ItemForm
        action={updateItem.bind(null, item.id)}
        submitLabel="Enregistrer"
        item={item}
      />
    </>
  )
}
