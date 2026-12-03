import {prisma} from '../config/db.js';

const getMovies = async (req, res) => {
     const movies = await prisma.movie.findMany();
  if (!movies) {
    return res.status(404).json({error: "no movies available!"})
  }

  res.status(200).json({
    status: "success",
    data: {
      movies
    }
  })
}


export {getMovies}