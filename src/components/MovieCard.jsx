function MovieCard({movie}) {

    function handleFavourite(){
        alert("added to favourite list")
    }

  return (
    <div className="movie-card">
      <div className="movie-poster">
        <img src="#" alt="movieposter" />
      </div>
      <div className="movie-title">
        <p>{movie}</p>
        <button className="favourite-tbn" onClick={handleFavourite}>❤️</button>
      </div>
    </div>
  );
}

export default MovieCard