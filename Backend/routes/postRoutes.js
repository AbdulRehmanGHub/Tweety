const { Router } = require("express");
const postController = require("../controllers/postController");
const { authGuard } = require("../controllers/authController");

const router = Router();

router.get("/", postController.list);
router.post("/", authGuard, postController.create);
router.delete("/:id", authGuard, postController.remove);
router.post("/:id/like", authGuard, postController.toggleLike);
router.post("/:id/comment", authGuard, postController.comment);
router.delete(
  "/:postId/comment/:commentId",
  authGuard,
  postController.deleteComment
);

module.exports = router;
