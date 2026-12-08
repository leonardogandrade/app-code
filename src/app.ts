import express, { type Express } from "express";
import userHandler from "./modules/users/routes";

const app: Express = express();
const PORT = 3333;

// Routes
app.use(express.json());

app.use("/", userHandler);

app.listen(PORT, (err) => {
  if (!err) {
    console.log(`App listening on port: ${PORT}`);
  }
});
