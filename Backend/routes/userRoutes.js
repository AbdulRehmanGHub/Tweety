const { Router } = require("express");
const userController = require("../controllers/userController");
const { authGuard } = require("../controllers/authController");

const router = Router();

router.get("/:username", userController.getByUsername);
router.put("/me", authGuard, userController.updateMe);

module.exports = router;
