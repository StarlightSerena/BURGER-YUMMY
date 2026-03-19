import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";
import cors from "cors";
import cookieParser from "cookie-parser";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(cors());
  app.use(express.json());
  app.use(cookieParser());

  // Mock Database
  const menuItems = [
    {
      id: "1",
      name: "McAloo Tikki Burger",
      description: "A golden fried potato and peas patty with a special blend of spices.",
      price: 99,
      category: "Burgers",
      image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=400&q=80",
      veg: true,
      popular: true,
    },
    {
      id: "2",
      name: "McChicken Burger",
      description: "Tender chicken patty with creamy mayonnaise and fresh lettuce.",
      price: 149,
      category: "Burgers",
      image: "https://images.unsplash.com/photo-1513185158878-8d8c1827003f?auto=format&fit=crop&w=400&q=80",
      veg: false,
      popular: true,
    },
    {
      id: "3",
      name: "Maharaja Mac",
      description: "The ultimate double-decker chicken burger with cheese and veggies.",
      price: 249,
      category: "Burgers",
      image: "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=400&q=80",
      veg: false,
      popular: true,
    },
    {
      id: "4",
      name: "Large Fries",
      description: "World-famous crispy golden fries.",
      price: 110,
      category: "Fries",
      image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=400&q=80",
      veg: true,
      popular: true,
    },
    {
      id: "5",
      name: "Coke (Medium)",
      description: "Refreshing Coca-Cola.",
      price: 85,
      category: "Beverages",
      image: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&w=400&q=80",
      veg: true,
      popular: false,
    },
    {
      id: "6",
      name: "McFlurry Oreo",
      description: "Creamy vanilla soft serve with crushed Oreo cookies.",
      price: 125,
      category: "Desserts",
      image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=400&q=80",
      veg: true,
      popular: true,
    },
  ];

  const offers = [
    {
      id: "o1",
      title: "McAloo Tikki Meal @ ₹149",
      description: "Get a McAloo Tikki Burger, Medium Fries & Medium Coke.",
      code: "MEAL149",
      image: "https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?auto=format&fit=crop&w=800&q=80",
    },
    {
      id: "o2",
      title: "Flat ₹50 Off on First App Order",
      description: "Valid on orders above ₹299.",
      code: "FIRST50",
      image: "https://images.unsplash.com/photo-1551782450-a2132b4ba21d?auto=format&fit=crop&w=800&q=80",
    },
  ];

  // API Routes
  app.get("/api/menu", (req, res) => {
    res.json(menuItems);
  });

  app.get("/api/offers", (req, res) => {
    res.json(offers);
  });

  app.post("/api/checkout", (req, res) => {
    const { items, total, address, phone } = req.body;
    console.log("Order received:", { items, total, address, phone });
    res.json({ success: true, orderId: "ORD" + Math.floor(Math.random() * 1000000) });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
