import express from "express";
import next from "next";
import cors from "cors";

// import your backend routes
import reputationRoutes from "./backend/reputation/reputation.routes.js";

const dev = process.env.NODE_ENV !== "production";

// tell Next where the frontend lives
const app = next({ dev, dir: "./frontend" });
const handle = app.getRequestHandler();

const server = express();

server.use(cors());
server.use(express.json());

// backend API routes
server.use("/api/reputation", reputationRoutes);

app.prepare().then(() => {
  server.all("*", (req, res) => {
    return handle(req, res);
  });

  const PORT = process.env.PORT || 3000;

  server.listen(PORT, () => {
    console.log(`SocialEdger running on port ${PORT}`);
  });
});