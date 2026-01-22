import certitficate from "../assets/winner.png"
import productimg from "../assets/productimg.png"

export const productsData = [
 {
  id:1,
  name:"certificate",
  catagory:"learning",
  price:100,
  stock:200,
  active:true,
  Image: certitficate
 },
  {
    id: 2,
    name: "Adidas",
    catagory: "Sneakers",
    price: "120",
    stock: "50000",
    active: true,
    Image: productimg
  },
  {
    id: 3,
    name: "Puma",
    catagory: "Hoodie",
    price: "75",
    stock: "25000",
    active: true,
    Image: certitficate
  },
  {
    id: 4,
    name: "Under Armour",
    catagory: "Shorts",
    price: "45",
    stock: "80000",
    active: true,
    Image: certitficate
  },
  {
    id: 5,
    name: "Reebok",
    catagory: "Running Shoes",
    price: "95",
    stock: "35000",
    active: false,
    Image: certitficate
  },
  {
    id: 6,
    name: "New Balance",
    catagory: "Tracksuit",
    price: "110",
    stock: "15000",
    active: true,
    Image: certitficate
  },
  {
    id: 7,
    name: "Levi's",
    catagory: "Jeans",
    price: "85",
    stock: "60000",
    active: true,
    Image: certitficate
  },
  {
    id: 8,
    name: "The North Face",
    catagory: "Jacket",
    price: "200",
    stock: "12000",
    active: true,
    Image: certitficate
  },
  {
    id: 9,
    name: "Converse",
    catagory: "Canvas Shoes",
    price: "65",
    stock: "45000",
    active: true,
    Image: certitficate
  },
  {
    id: 10,
    name: "Columbia",
    catagory: "Backpack",
    price: "55",
    stock: "30000",
    active: false,
    Image: certitficate
  },
  {
    id: 11,
    name: "Vans",
    catagory: "Skateboard Shoes",
    price: "70",
    stock: "40000",
    active: true,
    Image: certitficate
  },
] 
  

export const OrdersData = [
  {
    id: 1,
    product_id: 1,
    quantity: 10,
    active: true,
  },
  {
    id: 2,
    product_id: 3,
    quantity: 5,
    active: true,
  },
  {
    id: 3,
    product_id: 7,
    quantity: 15,
    active: true,
  },
  {
    id: 4,
    product_id: 2,
    quantity: 8,
    active: false,
  },
  {
    id: 5,
    product_id: 9,
    quantity: 20,
    active: true,
  },
  {
    id: 6,
    product_id: 4,
    quantity: 12,
    active: true,
  },
  {
    id: 7,
    product_id: 11,
    quantity: 3,
    active: true,
  },
  {
    id: 8,
    product_id: 6,
    quantity: 7,
    active: false,
  },
  {
    id: 9,
    product_id: 8,
    quantity: 2,
    active: true,
  },
  {
    id: 10,
    product_id: 5,
    quantity: 18,
    active: true,
  },
];
export const navItems = [
  { id: "dashboard", label: "Dashboard" },
  { id: "products", label: "Products" },
  { id: "orders", label: "Orders" },
  { id: "users", label: "Users" },
];
