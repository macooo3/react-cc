import { useParams, Link } from "react-router-dom";
import { useEffect } from "react";
import { useState } from "react";
import axios from "axios";

function Userz() {
  const { id } = useParams();
  const [currentU, setcurrentU] = useState({});
  useEffect(() => {
    fetchData(id);
  }, []);

  async function fetchData(id) {
    const { data } = await axios.get(
      `https://jsonplaceholder.typicode.com/users/${id}`
    );
    setcurrentU(data);
  }

  
  return (
    <>
    <Link to="/">Back HOme </Link>
        <div>{currentU.name}</div>
        <div>{currentU.username}</div>
        <div>{currentU.id}</div>
     
    </>
  );
}

export default Userz;
