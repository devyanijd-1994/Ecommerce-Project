import express from "express"
import {signUp, loginUser, updateUserRole} from "../controllers/userController.js";
import authorizeRoles from "../middleware/roleMiddleware.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/signup", signUp);

router.post("/login", loginUser)

router.put("/update-role/:userId", authMiddleware, authorizeRoles("superadmin"), updateUserRole);

export default router;