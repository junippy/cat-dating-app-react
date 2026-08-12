import { useState, useEffect } from 'react'
import './App.css'
import thumbsUp from './assets/thumbs-up.png';
import thumbsDown from './assets/thumbs-down.png';
import heart from './assets/heart.png';

function App() {
  const [imgVar, setImgVar] = useState(null);
  const [loading, setLoading] = useState(false);
  const [name, setName] = useState("");
  const [desc, setDesc] = useState("");
  const [temp, setTemp] = useState("");
  const [breeds, setBreeds] = useState([]);
  const [selectedIndex, setSelectedIndex] = useState(null);
  const [origin, setOrigin] = useState("");
  const [CC, setCC] = useState("");
  const [loves, setLoves] = useState([]);
  const [likes, setLikes] = useState([]);
  const [dislikes, setDislikes] = useState([]);
  const [selected, setSelected] = useState([]);
  const [doneSelecting, setDoneSelecting] = useState(false);
  const [recommendedA, setRecommendedA] = useState([]);
  const [showRecommended, setShowRecommended] = useState(false);

  const temperaments = [
    "Active",
    "Affectionate",
    "Agile",
    "Alert",
    "Calm",
    "Clever",
    "Curious",
    "Demanding",
    "Dependent",
    "Easy Going",
    "Energetic",
    "Enterprising",
    "Friendly",
    "Gentle",
    "Independent",
    "Intelligent",
    "Interactive",
    "Lively",
    "Loyal",
    "Outgoing",
    "Patient",
    "Playful",
    "Quiet",
    "Relaxed",
    "Reserved",
    "Sensitive",
    "Social",
    "Sweet",
    "Talkative",
    "Laidback",
    "Adaptable",
    "Adventurous",
    "Docile",
    "Extroverted",
    "Fun-loving",
    "Good-natured",
    "Mellow",
    "People-oriented",
    "Sociable",
    "Spirited",
    "Trainable",
    "Vocal",
    "Wary"
  ];


  async function getCats() {
    setLoading(true);
    const res = await fetch(
      "https://api.thecatapi.com/v1/images/search?has_breeds=1",
      {
        headers: {
          "x-api-key":
            "live_ZD37cnryEgEg2O9FlOb27TAjq4H5thBEJlJDn7e7fHoo4QtluJHn1hpEiXpIfzWw",
        },
      }
    );
    const json = await res.json();
    console.log(json);
    setName(json[0].breeds[0].name);
    setDesc(json[0].breeds[0].description);
    setTemp(json[0].breeds[0].temperament);
    setOrigin(json[0].breeds[0].origin);
    setCC(json[0].breeds[0].country_code);
    setImgVar(json[0].url);
    setLoading(false);
  }

  async function getBreeds() {
    try {
      const response = await fetch("https://api.thecatapi.com/v1/breeds", {
        headers: {
          "x-api-key": "live_ZD37cnryEgEg2O9FlOb27TAjq4H5thBEJlJDn7e7fHoo4QtluJHn1hpEiXpIfzWw",
        },
      });
      const data = await response.json();
      setBreeds(data);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  }
function showBreedImage(index) {
  const breed = breeds.find((b) => b.id === index);
  if (breed) {
    setImgVar(breed.image.url);
    setName(breed.name);
    setDesc(breed.description);
    setTemp(breed.temperament);
    setOrigin(breed.origin);
    setCC(breed.country_code);
  }
}

  const selectedBreed = selectedIndex !== null ? breeds[selectedIndex] : null;

useEffect(() => {
  getCats();
  getBreeds();
}, [])

function love(){
  setLoves((prev) => [...prev, name]);
  console.log(loves);
  getCats();
}

function like(){
  setLikes((prev) => [...prev, name]);
  console.log(likes);
  getCats();
}

function dislike(){
  setDislikes((prev) => [...prev, name]);
  console.log(dislikes);
  getCats();
}

function log(){
  console.log(`loves: ${loves}`);
  console.log(`likes: ${likes}`);
  console.log(`dislikes: ${dislikes}`);
  console.log(`selected: ${selected}`);
}

function toggleTemperament(temperament) {
    setSelected((current) => {
      if (current.includes(temperament)) {
        return current.filter((item) => item !== temperament);
      }

      return [...current, temperament];
    });
}

function doneSelectingFunc() {
  if (selected.length < 2){
    console.log("select more than 2 bruh")
  } else {
    setDoneSelecting(true);
    console.log(selected);
  }
  
}

function getRecommended() {
  const recommended = [];

  for (let i = 0; i < breeds.length; i++) {
    const cat = breeds[i];
    const catTemperaments = cat.temperament.split(", ");

    let matches = 0;

    for (let j = 0; j < selected.length; j++) {
      if (catTemperaments.includes(selected[j])) {
        matches++;
      }
    }

    if (matches >= 3) {
      recommended.push({
        cat: cat,
        matches: matches
      });
    }
  }

  // Most matches first
  recommended.sort((a, b) => b.matches - a.matches);

  console.log(recommended);
  setRecommendedA(recommended);
  setShowRecommended(true);
}

return (
    <div>
      {doneSelecting ? (
      <>
      <h1>Pussy Finder</h1>
      <br /><hr />
      <p>to see recommended cats based off of your chosen temperaments, click here:</p>
      <button className='button' onClick={getRecommended}>Recommended Cats</button><br /><hr />

  <p>If you want to chose a specific breed, do so right here: </p>
  <select id="breed_selector" onChange={(e) => showBreedImage(e.target.value)}>
  <option value="">Select a breed</option>
  {breeds
    .filter((breed) => breed.image)
    .map((breed) => (
      <option key={breed.id} value={breed.id}>
        {breed.name}
      </option>
    ))}
</select>

      <br /><br />
      {loading && <p>Loading...</p>}
      {imgVar && <img className='image' src={imgVar} />}
      {name && desc && <hr />}
      {name && <h3>{name}</h3>}
      {name && desc && <hr />}
      {desc && <p><b>Description:</b> {desc}</p>}
      {temp && <p><b>Temperament:</b> {temp}</p>}
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', justifyContent: "center" }}>
      {origin && CC && <p>Country of Origin:</p>}
      {CC && <img alt={`Flag of ${origin}`} title={origin} src={`https://flagsapi.com/${CC}/flat/64.png`} />}
      </div>

  <div className="btnsDiv">

    <button className="getBtns" onClick={dislike}>
      <img
        className="icon"selected
        src={thumbsDown}
        title="I dislike this cat"
      />
    </button>

    <button className="getBtns" onClick={love}>
      <img className="icon" src={heart} title="I LOVE THIS CAT" />
    </button>
    
    <button className="getBtns" onClick={like}>
      <img
        className="icon"
        src={thumbsUp}
        title="I like this cat"
      />
    </button>
    <br />
  </div><br /><hr /><br />

<button onClick={() => setShowRecommended(!showRecommended)}>
      {showRecommended ? "Hide Recommendations" : "Show Recommendations"}
      </button>

<div className="results-container">

  <div className="recommended-section">
    {showRecommended && recommendedA && (
      <>
        <h2>Recommended Cats</h2>

        {recommendedA.map((item, index) => (
          <div key={item.cat.id}>
            <h3>
              #{index + 1} {item.cat.name}
            </h3>

            <p>{item.matches} matching temperaments</p>
            <p>{item.cat.temperament}</p>
          </div>
        ))}
      </>
    )}
  </div>

{showRecommended && recommendedA && (
  <div className="selected-section">
    <h2>Your Preferred Temperaments</h2>

    {selected.map((temperament) => (
      <p key={temperament}>
        {temperament}
      </p>
    ))}
  </div>
)}
</div><br /><hr /><br />
<div>
  <div className="ratings-container">

  <div>
    <h2>❤️ Loved</h2>
    {loves.map((cat) => (
      <p key={cat}>{cat}</p>
    ))}
  </div>

  <div>
    <h2>👍 Liked</h2>
    {likes.map((cat) => (
      <p key={cat}>{cat}</p>
    ))}
  </div>

  <div>
    <h2>👎 Disliked</h2>
    {dislikes.map((cat) => (
      <p key={cat}>{cat}</p>
    ))}
  </div>

</div>
</div>

  </>
  ) : (
    <>
   <div>
    <h1>choose at least 2 temperaments you like in a cat:</h1>
    <p>(the more you choose, the more cats that can be recommended)</p>
      {temperaments.map((temperament) => (
        <label key={temperament}>
          <input
            type="checkbox"
            checked={selected.includes(temperament)}
            onChange={() => toggleTemperament(temperament)}
          />
          {temperament}
        </label>
      ))}<br /><br />
      <button onClick={doneSelectingFunc}>all done choosing</button>
    </div>
    </>
    )}
    </div>
  );

}

export default App


