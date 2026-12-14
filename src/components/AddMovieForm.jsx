import { useState } from "react";
function AddMovieForm({ onAdd }) {
  const [title, setTitle] = useState("");
  const [year, setYear] = useState("");
  const [genre, setGenre] = useState("");
  const [rate, setRate] = useState("");

  // trim עוזר למחוק את הרווחים בהתחלה ובסוף לאחר הוספה של סרט חדש אם ובטעות נלחץ רווח
  // זה פתרון שגימיני אמליץ להשתמש בשביל לפתור את הבעיה
  const handleSubmit = () => { 
    if (title.trim() === "" || year === "" || genre.trim() === "" || rate === "") {
      alert("something empty");
      return;
    }

    if (Number(rate) > 10 || Number(rate) < 0) {
      alert("rate must be between 0 and 10");
      setRate("");
      return;
    }

    const newMovie = {
      id: Date.now(),
      title: title.trim(),
      year: Number(year), // המרה מטקסט למספר
      genre: genre.trim(),
      rate: Math.round(Number(rate) * 10) / 10,
      liked: false,
    };

    onAdd(newMovie);

    setTitle("");
    setYear("");
    setGenre("");
    setRate("");
  };

  return (
    <div>
      <h2>Add movie</h2>
      <input onChange={(e) => setTitle(e.target.value)} placeholder="enter movie name" value={title} />
      <input type="number" onChange={(e) => setYear(e.target.value)} placeholder="enter movie year" value={year} />
      <input onChange={(e) => setGenre(e.target.value)} placeholder="enter movie genre" value={genre} />
      <input type="number" onChange={(e) => setRate(e.target.value)} placeholder="enter movie rate" value={rate} />
      <button onClick={handleSubmit}>Add➕</button>
    </div>
  );
}

export default AddMovieForm;
