import Button from "../Elements/Button";

const ProductCard = (props) => {
  const { children } = props;

  return (
    <div className="max-w-sm p-6 bg-sky-100 rounded-md shadow-md flex flex-col justify-between">
      {children}
    </div>
  );
};

const Header = (props) => {
  const { image } = props;

  return <img src={image} alt="" className="w-full h-40 object-cover" />;
};

const Body = (props) => {
  const { title, children, category } = props;

  return (
    <div className="my-4 h-full">
      <h5 className="text-lg font-bold text-slate-700">{title}</h5>
      <p className="mt-2 text-slate-600">{children}</p>
      <p className="mt-2 text-slate-400">Category : {category}</p>
    </div>
  );
};

const Footer = (props) => {
  const { price, handleAddToCart, id } = props;

  return (
    <div className="flex gap-4 items-center justify-between">
      <p className="text-xl font-semibold text-slate-800">
        {price.toLocaleString("en-US", { style: "currency", currency: "USD" })}
      </p>
      <Button
        classname="bg-blue-600 text-white"
        onClick={() => handleAddToCart(id)}
      >
        Add To Cart
      </Button>
    </div>
  );
};

ProductCard.Header = Header;
ProductCard.Body = Body;
ProductCard.Footer = Footer;

export default ProductCard;
