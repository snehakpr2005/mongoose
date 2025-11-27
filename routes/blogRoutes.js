import {
    createBlog,
    deleteBlog,
    getAllBlogs,
    getBlogById,
    updateBlog
} from "../controllers/blogController.js";

import express from "express";

const router = express.Router();  // <-- Correct

router.post("/", createBlog);
router.get("/", getAllBlogs);
router.get("/:id", getBlogById);
router.put("/:id", updateBlog);
router.delete("/:id", deleteBlog);

export default router;
