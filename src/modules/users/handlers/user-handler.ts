import { type Request, type Response } from "express";

export default function userHandler(req: Request, res: Response) {
  res.json({
    name: "username",
    role: "developer",
  });
}
