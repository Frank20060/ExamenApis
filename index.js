import "dotenv/config";
import express from "express";
import cors from "cors";
import routerMascota from "./router/mascotasRutas.js";
import conectDB from "./config/db.js";

conectDB();
const app = express();
const PORT = process.env.PORT || 8000;

app.use(express.json());
app.use(cors());

app.get("/api", (req, res) => {
  res.json({
    message: "Api de mascotas",
  });
});

app.use("/api/mascotas", routerMascota);

app.listen(PORT, () => {
  console.log("Server escuchando el puerto", PORT);
});
