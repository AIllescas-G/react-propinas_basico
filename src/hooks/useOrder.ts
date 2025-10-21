import { useState } from "react"
import type { MenuItem, OrderItem } from "../types"



export default function useOrder() {

    const [order, setOrder] = useState<OrderItem[]>([])
    const [tips, setTips] = useState(0)

    const addItem = (item: MenuItem) => {
        const itemExist = order.find(orderExits => orderExits.id === item.id)
        if (itemExist) {
            const updateOrder = order.map(ordeItem => ordeItem.id === item.id ?
                { ...ordeItem, quantity: ordeItem.quantity + 1 }
                : ordeItem
            )
            setOrder(updateOrder)
        } else {
            const ordetAux = { ...item, quantity: 1 }
            setOrder([...order, ordetAux])
        }
    }

    const removeItem = (id:MenuItem['id']) => {

        const removeAux = order.filter(orderRemove => orderRemove.id !== id)
        setOrder(removeAux)

    }

    return {
        order,
        tips, 
        setTips,
        addItem,
        removeItem
    }
}
