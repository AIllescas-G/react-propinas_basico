import { useMemo } from "react"
import { OrderItem } from "../types"

type OrderProps = {
    order: OrderItem[]
    tips: number;
}



export default function OrderTotal({ order, tips }: OrderProps) {



    const subtotalAmount = useMemo(() => order.reduce((total, item) => total + (item.quantity * item.price), 0), [order]);

    const tipAmount = useMemo(() => subtotalAmount * tips, [order, tips]);
    const totalAmount = useMemo(() => tipAmount + subtotalAmount, [order, tips])




    return (
        <>
            <div className=" space-y-3">

                <h2 className="  font-black text-2xl">Totales y propina</h2>

                <p>Subtotal a pagar: {''}
                    <span className=" font-bold"> {subtotalAmount} €</span>
                </p>

                <p>Propina: {''}
                    <span className=" font-bold"> {tipAmount}  €</span>
                </p>

                <p>TOTAL a pagar: {''}
                    <span className=" font-bold"> {totalAmount} €</span>
                </p>



            </div>
        </>
    )
}
