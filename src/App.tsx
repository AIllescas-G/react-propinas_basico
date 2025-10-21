import MenuItems from "./components/MenuItems"
import OrderContents from "./components/OrderContents"
import OrderTotal from "./components/OrderTotal"
import TipForm from "./components/TipForm"
import { menuItems } from "./data/db"
import useOrder from "./hooks/useOrder"





function App() {

  const { order, addItem, removeItem, setTips, tips } = useOrder()

  return (
    <>
      <header className=" bg-teal-400 py-5">
        <h1 className=" text-center text-4xl font-black"> Calculadora de propinas</h1>
      </header>
      <main className=" max-w-7xl mx-auto  p-20 md:grid grid-cols-2">

        <div>
          <h2 className=" text-2xl font-bold mb-4">Menú</h2>
          <div className=" space-y-3">
            {menuItems.map(items => (
              <MenuItems
                key={items.id}
                item={items}
                addItem={addItem}
              />

            ))}
          </div>

        </div>
        <div className=" border border-dashed border-slate-300 p-5 rounded-lg space-y-10 ml-5">
          <OrderContents
            order={order}
            removeItem={removeItem}
          />
          <OrderTotal
            order={order}
            tips = {tips}
          />

          <TipForm
          setTips = {setTips}
          />
        </div>
      </main>
    </>
  )
}

export default App
