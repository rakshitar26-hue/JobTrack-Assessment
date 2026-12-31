import express from "express";
import mongoose from "mongoose";
import Job from "../models/job.js";
import auth from "../middleware/auth.js";

const router = express.Router();
router.use(auth); // Protect all job routes with JWT

const statuses = ["Applied", "Assessment", "Interview", "Selected", "Rejected"];

// View all jobs for the logged-in user
router.get("/", async (req, res) => {
  try {
    const jobs = await Job.find({ user: req.userId }).sort({ createdAt: -1 });
    res.json(jobs);
  } catch {
    res.status(500).json({ message: "Could not fetch jobs" });
  }
});

// Add job
router.post("/", async (req, res) => {
  try {
    const { company, role, status = "Applied" } = req.body;

    if (typeof company !== "string" || !company.trim() || company.trim().length > 100) {
      return res.status(400).json({ message: "Enter a valid company name" });
    }
    if (typeof role !== "string" || !role.trim() || role.trim().length > 100) {
      return res.status(400).json({ message: "Enter a valid job role" });
    }
    if (!statuses.includes(status)) {
      return res.status(400).json({ message: "Invalid application status" });
    }

    const job = await Job.create({ 
      company: company.trim(), 
      role: role.trim(), 
      status, 
      user: req.userId 
    });
    res.status(201).json(job);
  } catch {
    res.status(500).json({ message: "Could not add job" });
  }
});

// Update job
router.put("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { company, role, status } = req.body;

    if (!mongoose.isObjectIdOrHexString(id)) {
      return res.status(400).json({ message: "Invalid job ID" });
    }
    if (typeof company !== "string" || !company.trim() || company.trim().length > 100) {
      return res.status(400).json({ message: "Enter a valid company name" });
    }
    if (typeof role !== "string" || !role.trim() || role.trim().length > 100) {
      return res.status(400).json({ message: "Enter a valid job role" });
    }
    if (!statuses.includes(status)) {
      return res.status(400).json({ message: "Invalid application status" });
    }

    const job = await Job.findOneAndUpdate(
      { _id: id, user: req.userId },
      { company: company.trim(), role: role.trim(), status },
      { returnDocument: "after", runValidators: true }
    );
    if (!job) {
      return res.status(404).json({ message: "Job not found" });
    }
    res.json(job);
  } catch {
    res.status(500).json({ message: "Could not update job" });
  }
});

// Delete job
router.delete("/:id", async (req, res) => {
  try {
    if (!mongoose.isObjectIdOrHexString(req.params.id)) {
      return res.status(400).json({ message: "Invalid job ID" });
    }
    const job = await Job.findOneAndDelete({ _id: req.params.id, user: req.userId });
    if (!job) {
      return res.status(404).json({ message: "Job not found" });
    }
    res.json({ message: "Job deleted successfully" });
  } catch {
    res.status(500).json({ message: "Could not delete job" });
  }
});

export default router;
