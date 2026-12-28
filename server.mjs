import { createServer } from "node:http";

const names = ["Laptop","Mouse","Desk","Chair","Phone","Lamp","Monitor","Keyboard","Bag","Pen","Tablet","Speaker"];
const products = names.map((name, i) => ({ id: i + 1, name, price: (i + 1) * 15 }));

createServer((req, res) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Content-Type", "application/json");
  if (req.url === "/products") return res.end(JSON.stringify(products));
  res.statusCode = 404;
  res.end(JSON.stringify({ error: "Not found" }));
}).listen(4000, () => console.log("API on http://localhost:4000/products"));
