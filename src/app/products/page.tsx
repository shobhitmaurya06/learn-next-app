import Link from "next/link";

const Products = () => {
    const product = [
        { id: 1, name: "mobile", price: 400 },
        { id: 2, name: "charger", price: 500 },
        { id: 3, name: "watch", price: 600 },
        { id: 4, name: "laptop", price: 700 },
    ]
    return (
        <div className="flex  h-screen w-screen items-center justify-center flex-col gap-4">
            <h2 className="text-3xl capitalize text-blue">
                this is a products page
            </h2>
            <div className="grid gap-4 grid-cols-1">
                {product.map((product => (
                    <div className="flex gap-5 border-2 py-2 px-4">
                        <h1 className="text-lg font-bold ">{product.name}</h1>
                        <p className="text-2xl ">{product.price}</p>
                        <Link href={`/products/${product.id}`} className="text-blue-600 hover:text-red-600  active:text-green"> click me</Link>
                    </div>
                )))
                }
            </div>

        </div>
    )
}

export default Products;
