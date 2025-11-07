import express from "express";
import morgan from "morgan";
import colors from "colors";

const app = express();

app.use(express.json());
app.use(morgan("dev"));

app.get("/", (req, res) => {
  res.send("🚀 Servidor CashTrackr funcionando correctamente!");
});

export default app;
