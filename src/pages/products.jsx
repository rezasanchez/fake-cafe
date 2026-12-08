import { useEffect, useState } from "react";
import ProductCard from "../components/Fragments/ProductCard";
import Navbar from "../components/Layouts/Navbar";
import { getProduct } from "../services/products.service";

const ProductsPage = () => {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [totalPrice, setTotalPrice] = useState(0);

  useEffect(() => {
    getProduct((data) => {
      setProducts(data);
    });
  }, []);

  useEffect(() => {
    setCart(JSON.parse(localStorage.getItem("cart")) || []);
  }, []);

  useEffect(() => {
    if (products.length > 0 && cart.length > 0) {
      const sum = cart.reduce((acc, item) => {
        const product = products.find((product) => product.id === item.id);
        return acc + product.price * item.qty;
      }, 0);
      setTotalPrice(sum);
      localStorage.setItem("cart", JSON.stringify(cart));
    }
  }, [cart, products]);

  const handleAddToCart = (id) => {
    if (cart.find((item) => item.id === id)) {
      setCart(
        cart.map((item) =>
          item.id === id ? { ...item, qty: item.qty + 1 } : item,
        ),
      );
    } else {
      setCart([
        ...cart,
        {
          id,
          qty: 1,
        },
      ]);
    }
  };

  return (
    <div>
      <Navbar />
      <div className="flex flex-col-reverse lg:flex-row p-10">
        <div className="my-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 px-4 justify-center w-3/4">
          {products.length > 0 &&
            products.map((product) => (
              <ProductCard key={product.id}>
                <ProductCard.Header image={product.image_url} />
                <ProductCard.Body
                  title={product.name}
                  category={product.category}
                >
                  {product.description}
                </ProductCard.Body>
                <ProductCard.Footer
                  price={product.price}
                  id={product.id}
                  handleAddToCart={handleAddToCart}
                />
              </ProductCard>
            ))}
        </div>
        <div className="w-1/4">
          <table className="min-w-full text-sm">
            <thead>
              <tr className="border-b border-gray-300 bg-gray-50 text-xs uppercase tracking-wide text-gray-600">
                <th className="px-5 py-3 text-left font-semibold">Product</th>
                <th className="px-5 py-3 text-right font-semibold">Price</th>
                <th className="px-5 py-3 text-center font-semibold">
                  Quantity
                </th>
                <th className="px-5 py-3 text-right font-semibold">Total</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {cart.length === 0 ? (
                <tr>
                  <td
                    colSpan={4}
                    className="px-5 py-10 text-center text-gray-500"
                  >
                    Cart masih kosong
                  </td>
                </tr>
              ) : (
                products.length > 0 &&
                cart.map((item) => {
                  const product = products.find(
                    (product) => product.id === item.id,
                  );
                  return (
                    <tr
                      key={item.id}
                      className="transition-colors hover:bg-gray-50"
                    >
                      <td className="px-5 py-4 font-medium text-gray-900">
                        {product.name}
                      </td>
                      <td className="px-5 py-4 text-right tabular-nums text-gray-700">
                        {product.price}
                      </td>
                      <td className="px-5 py-4 text-center tabular-nums text-gray-700">
                        {item.qty}
                      </td>
                      <td className="px-5 py-4 text-right font-medium tabular-nums text-gray-900">
                        {(item.qty * product.price).toLocaleString("en-US", {
                          style: "currency",
                          currency: "USD",
                        })}
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
            <tfoot>
              <tr className="border-t-2 border-gray-200 bg-gray-50">
                <td
                  colSpan={3}
                  className="px-5 py-4 text-right text-base font-bold text-gray-900"
                >
                  Total Price
                </td>
                <td className="px-5 py-4 text-right text-base font-bold tabular-nums text-gray-900">
                  {totalPrice.toLocaleString("en-US", {
                    style: "currency",
                    currency: "USD",
                  })}
                </td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ProductsPage;
