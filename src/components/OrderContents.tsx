import { MenuItem, OrderItem } from "../types"

type OrderProps = {
    order: OrderItem[]
    removeItem: (id:MenuItem['id']) => void
}

export default function OrderContents({ order, removeItem }:OrderProps) {


    return (
        <div>
            <h2 className=" font-black text-4xl">Consumo</h2>
            <div className=" space-y-3 mt-5">
                {order.length === 0 ? <p className=" text-center"> no hay elementos</p>
                 : (
                    order.map(item => (

                     <div 
                     key={item.id} 
                     className=" flex  justify-between border-b border-gray-300 p-6 items-center">
                        <p>
                            {item.name} - {item.price} € 
                        </p>
                        <p className=" text-sm font-black"> catidad: {item.quantity} - TOTAL: {item.price * item.quantity} </p>

                        <button 
                        onClick={() => removeItem(item.id)}
                        className="bg-red-600 h-5 w-6 rounded-full text-white font-black text-xs ">
                            X
                        </button>
                     </div>

                    ))

                ) }
            </div>
        </div>
    )
}
