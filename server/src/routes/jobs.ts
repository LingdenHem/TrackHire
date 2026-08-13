import { Router } from "express";
import { pool } from "../config/db.js";
import type { Request, Response } from "express";
import auth from "../middleware/auth.js";

const router = Router();

router.post("/", auth, async (req: Request, res: Response) => {
  try {
    const { company, position, status, job_type, date_applied } = req.body;
    const userId = req.user?.userId;
    const result = await pool.query(
      `INSERT INTO jobs(user_id,company, position, status, job_type, date_applied)
      VALUES ($1, $2, $3, $4, $5, $6)
      RETURNING *`,
      [userId, company, position, status, job_type, date_applied],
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

router.get("/", auth, async (req: Request, res: Response) => {
  try {
    const userId = req.user?.userId;
    const result = await pool.query(
      `SELECT * FROM jobs
       WHERE user_id = $1
       ORDER BY id DESC`,
      [userId],
    );

    res.status(200).json(result.rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Something went wrong",
    });
  }
});

router.delete("/:id", auth, async (req: Request, res: Response) => {
  const { id } = req.params;
  const userId = req.user?.userId;
  try {
    const result = await pool.query(
      `DELETE FROM jobs
     WHERE id = $1
     AND user_id = $2
     RETURNING *`,
      [id, userId],
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        message: "Job not found",
      });
    }

    return res.status(200).json({
      message: "Job deleted successfully",
      job: result.rows[0],
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      message: "Something went wrong",
    });
  }
});

router.patch("/:id", auth, async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const userId = req.user?.userId;
    const { company, position, status, jobType, dateApplied } = req.body;
    const result = await pool.query(
      `UPDATE jobs
   SET company = $1,
       position = $2,
       status = $3,
       job_type = $4,
       date_applied = $5
   WHERE id = $6
   AND user_id = $7
   RETURNING *`,
      [company, position, status, jobType, dateApplied, id, userId],
    );
    if (result.rows.length === 0) {
      return res.status(404).json({
        message: "Job not found",
      });
    }

    return res.status(200).json({
      message: "Job updated successfully",
      job: result.rows[0],
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      message: "Something went wrong",
    });
  }
});
export default router;
