
import express from "express";

import {
    viewReviewInvitation,
    createProductReview,
    listPublicReviews,
    createGeneralReview
} from "../controllers/review.controller.js";

import { authenticate } from "../middleware/auth.middleware.js";

const router = express.Router();

router.get("/", listPublicReviews);

// Existing purchase-based email review routes
router.get("/invitation/:token", viewReviewInvitation);
router.post("/invitation/:token", createProductReview);

// New login-based review route
router.post("/", authenticate, createGeneralReview);

export default router;
