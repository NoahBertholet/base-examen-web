import ItemForm from '@/components/ItemForm'
import { createItem } from '@/app/actions'

export default function NewItemPage() {
  return (
    <>
      <h1 className="mb-6 text-2xl font-bold">Nouvel item</h1>
      <ItemForm action={createItem} submitLabel="Ajouter" />
    </>
  )
}
