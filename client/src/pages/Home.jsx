import { Link } from "react-router-dom"

const Home = () => {
  return (
    <div>
        <h1>Home</h1>
        <Link to={"/upload-audio"}>Upload Audio</Link>
        <div></div>
        <Link to={"/khutbahs"}>View Khutbahs</Link>



    </div>

  )
}

export default Home