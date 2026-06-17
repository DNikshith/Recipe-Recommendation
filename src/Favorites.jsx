import { useState, useEffect } from "react";
import axios from "axios";
import "./Favorites.css";

function Favorites() {
  const [favorites, setFavorites] = useState([]);
  const [selectedRecipe, setSelectedRecipe] = useState("");

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("bujji_user"));
    if (!user) return;

    axios
      .get(`http://localhost:5000/api/favorites/${user.id}`)
      .then((res) => setFavorites(res.data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div className="favorites-page">
      <h1 className="fav-heading">❤️ My Favorite Recipes</h1>

      <div className="favorites-container">

        {/* LEFT SIDE LIST */}
        <div className="favorites-list">
          {favorites.length === 0 && <p>No favorites saved yet.</p>}

          {favorites.map((item) => (
            <div
              key={item._id}
              className="favorite-item"
              onClick={() => setSelectedRecipe(item.recipe)}
            >
              🍽 {item.title}
            </div>
          ))}
        </div>

        {/* RIGHT SIDE FULL RECIPE */}
        <div className="favorites-recipe">
          {selectedRecipe ? (
            <pre className="recipe-box">{selectedRecipe}</pre>
          ) : (
            <p className="select-text">Click a dish to view the recipe</p>
          )}
        </div>

      </div>
    </div>
  );
}

export default Favorites;
