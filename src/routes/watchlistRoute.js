import { Router } from "express";
import { addToWatchlist, removeFromWatchlist, updateWatchlistItem } from "../controllers/watchlistController.js";
import { authMiddleware } from "../middleware/authMiddleware.js";


const router = Router();

router.use(authMiddleware);

router.post('/', addToWatchlist)
router.delete('/:id', removeFromWatchlist)
router.put('/:id', updateWatchlistItem)

export default router;