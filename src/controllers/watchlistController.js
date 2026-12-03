import {prisma} from '../config/db.js'

const addToWatchlist = async (req, res) => {
    const {movieId, userId, status, rating, notes} = req.body;

    const movie = await prisma.movie.findUnique({
        where: {id: movieId}
    })

    if (!movie) {
        return res.status(404).json({error: "Movie not found!"})
    }
    // check if the user added the movie to watchlist
   const isMovieInWatchlist = await prisma.watchListItem.findFirst({
  where: {
    userId: userId,
    movieId: movieId,
  },
});

    if (isMovieInWatchlist) {
        return res.status(400).json({error: "Movie already exist in the watchlist"})
    }

    const watchlistItem = await prisma.watchListItem.create({
        data: {
            userId,
            movieId,
            status: status || "PLANNED",
            rating,
            notes
        }
    });
    res.status(201).json({
        status: "success",
        data: {
            watchlistItem
        }
    })
}

const removeFromWatchlist = async (req, res) => {
    const watchlistitem = await prisma.watchListItem.findUnique({
        where: {id: req.params.id}
    })

    if (!watchlistitem) {
        return res.status(404).json({status: "failed", message: "movie not in watchlist"})
    }
    if (watchlistitem.userId !== req.user.id) {
         return res.status(403).json({status: "failed", message: "not allowed to delete this item"})
    }

    await prisma.watchListItem.delete({
        where: {id: req.params.id}
    });
    res.status(200).json({
        status: "success",
        message: "Movie has been deleted"
    })
}

const updateWatchlistItem = async (req, res) => {
  const { status, rating, notes } = req.body;

  
  const watchlistItem = await prisma.watchListItem.findUnique({
    where: { id: req.params.id },
  });

  if (!watchlistItem) {
    return res.status(404).json({
      status: "error",
      message: "Watchlist item not found",
    });
  }

  if (watchlistItem.userId !== req.user.id) {
    return res.status(403).json({
      status: "error",
      message: "You're not allowed to update this item",
    });
  }

  
  const updatedItem = await prisma.watchListItem.update({
    where: { id: req.params.id },
    data: {
      status,
      rating,
      notes,
    },
  });

  return res.status(200).json({
    status: "success",
    data: {
      watchlistItem: updatedItem,
    },
  });
};
export{addToWatchlist, removeFromWatchlist, updateWatchlistItem}