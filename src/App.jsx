import { useState, useEffect } from "react";
import Card from "./components/Card";
import Navbar from "./components/Navbar";
import "./App.css";

function App() {
  const [data, setData] = useState({});
  const [inputValue, setInputValue] = useState("galihap76");
  const [isLoading, setIsLoading] = useState(false);

  const handleInputChange = (event) => {
    setInputValue(event.target.value);
  };

  const handleButtonClick = async () => {
    setIsLoading(true);

    try {
      const res = await fetch(`https://api.github.com/users/${inputValue}`);
      const data = await res.json();
      setData(data);
    } catch (error) {
      console.error("An error occurred:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    handleButtonClick();
  }, []);

  return (
    <>
      <Navbar
        handleInputChange={handleInputChange}
        handleButtonClick={handleButtonClick}
        isLoading={isLoading}
      />
      <Card data={data} />
    </>
  );
}

export default App;
