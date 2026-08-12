import { Router } from "express";
import { pool } from "../config/db.js";
import type { Request, Response } from "express";

const router = Router();

router.post("/", async (req: Request, res: Response) => {
  try {
    const { company, position, status, jobType, dateApplied } = req.body;

    const result = await pool.query(
      `INSERT INTO jobs(company, position, status, job_type, date_applied)
      VALUES ($1, $2, $3, $4, $5)
      RETURNING *`,
      [company, position, status, jobType, dateApplied],
    );
    res.status(201).json({
      message: "Job added successfully",
      job: result.rows[0],
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Something Went wrong" });
  }
});

router.get("/", async (req: Request, res: Response) => {
  try {
    const result = await pool.query("SELECT * FROM jobs ORDER BY id DESC");

    res.status(200).json(result.rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Something went wrong",
    });
  }
});
export default router;
