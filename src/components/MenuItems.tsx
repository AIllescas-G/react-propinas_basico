import type { MenuItem} from "../types"


type MenuItemsProps = {
    item: MenuItem,
    addItem: (item:MenuItem) => void
}

export default function MenuItems({ item, addItem }: MenuItemsProps) {
    return (
        <>
            <button onClick={() => addItem(item)}
                className="  border-2 border-teal-400 hover:bg-teal-200 w-full p3 justify-between">
                <p>{item.name}</p>
                <p className=" font-bold"> {item.price} €</p>
            </button>
        </>
    )
}
