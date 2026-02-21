import "./App.css";
import { useState } from "react";
import { useGithubUser } from "./useGithubUser";

function App() {
  const [username, setUsername] = useState<string | null>(null);
  const [inputValue, setInputValue] = useState("");
  const { user, loading, error, refetch } = useGithubUser(username);

  return (
    <>
      <input
        type="text"
        value={inputValue}
        onChange={(event) => {
          setInputValue(event.target.value);
        }}
      />
      <button onClick={() => setUsername(inputValue)}> Cerca </button>

      {user && <button onClick={() => refetch()}>Ricarica</button>}

      {loading && <p>Caricamento</p>}
      {error && (
        <p>
          Errore:
          {typeof error === "object" && "message" in error
            ? (error as { message: string }).message
            : String(error)}
        </p>
      )}
      {user && !(user instanceof Error) && (
        <>
          <h2>{user.name}</h2>
          <p>{user.bio}</p>
          <img src={user.avatar_url} alt={user.name} />
        </>
      )}
    </>
  );
}

export default App;
