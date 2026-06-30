const express = require("express");

const router = express.Router();

const {
  addReview,
  getReviews,
  getReviewById,
  updateReview,
  deleteReview
} = require("../controllers/reviewController");

router.post("/", addReview);

router.get("/", getReviews);

router.get("/:id", getReviewById);

router.put("/:id", updateReview);

router.delete("/:id", deleteReview);

module.exports = router;