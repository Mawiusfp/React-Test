import { useState } from "react";
import './ApiWidget.css'

function ApiWidget() {
  const [joke, setJoke] = useState("");

  const url = "https://v2.jokeapi.dev/joke/Programming";

  const fetchData = async () => {
    try {
        const res = await fetch(url);
        const json = await res.json();

        if(json.type === "single") {
            setJoke(json.joke);
        } else {
            setJoke(`${json.setup}\n${json.delivery}`);
        }
        
    } catch (err) {
      console.error("Error fetching joke:", err);
    }
  };

  return (
    <div className="api-widget">
      <h3>Programming Jokes</h3>
      <button onClick={fetchData}>Get Joke</button>
      {joke && <div className="api-content">{joke}</div>}
    </div>
  );
}

export default ApiWidget;
