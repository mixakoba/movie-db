const connectDB = require('./config/db');
const Movie = require('./movieModel');

const start = async () => {
    await connectDB();

    await addMovies();
    await getMovies();

    const movie = await Movie.findOne();

    await updateMovieRating(movie._id, 9);
    await removeMovie(movie._id);
};


const addMovies = async () => {
    try {
        // 1 movie
        await Movie.create({
            title: 'Inception',
            director: 'Christopher Nolan',
            releaseYear: 2010,
            genre: 'Action',
            imdbRating: 8.8,
        });

        await Movie.create([
            {
                title: 'Interstellar',
                director: 'Christopher Nolan',
                releaseYear: 2014,
                genre: 'Drama',
                imdbRating: 8.6,
            },
            {
                title: 'The Dark Knight',
                director: 'Christopher Nolan',
                releaseYear: 2008,
                genre: 'Action',
                imdbRating: 9.0,
            },
            {
                title: 'Bad Movie',
                director: 'Unknown',
                releaseYear: 2020,
                genre: 'Comedy',
                imdbRating: 12,
            },
        ]);

    } catch (error) {
        console.log('CREATE ERROR:');
        console.log(error.message);
    }
};


const getMovies = async () => {
    try {
        const allMovies = await Movie.find().select('-_id -__v');
        console.log('🎬 ALL:', allMovies);

        const topMovies = await Movie.find({ imdbRating: { $gt: 8 } });
        console.log('⭐ TOP:', topMovies);

        const filtered = await Movie.find({
            releaseYear: { $gt: 2010 },
            genre: { $in: ['Action', 'Drama'] },
        });
        console.log('FILTERED:', filtered);

    } catch (error) {
        console.log('READ ERROR:', error.message);
    }
};


const updateMovieRating = async (movieId, newRating) => {
    try {
        const updated = await Movie.findByIdAndUpdate(
            movieId,
            { imdbRating: newRating },
            { new: true, runValidators: true }
        );

        console.log('️UPDATED:', updated);

    } catch (error) {
        console.log('UPDATE ERROR:', error.message);
    }
};


const removeMovie = async (movieId) => {
    try {
        const result = await Movie.deleteOne({ _id: movieId });

        if (result.deletedCount === 0) {
            console.log('ფილმი ვერ მოიძებნა');
        } else {
            console.log('ფილმი წარმატებით წაიშალა');
        }

    } catch (error) {
        console.log('DELETE ERROR:', error.message);
    }
};


start();