import { Router } from "express";
import {
  createLead,
  getLeads,
  updateLead,
  getFilteredLeads,
} from "../controllers/lead.controller.js";

const leadRouter = Router();

// Create + Get leads
leadRouter.route("/")
  .post(createLead)
  .get(getLeads);

// Update lead
leadRouter.route("/:id").put(updateLead);

// Filter leads
leadRouter.route("/filter").get(getFilteredLeads);

export default leadRouter;