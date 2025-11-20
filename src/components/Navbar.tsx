import { Link } from "react-router-dom";


function Navbar(){
    return (
        <nav style={{display: "flex",
        justifyContent: "space-between",
        gap:"30px",
        padding: "15px 30px",
        background: "#111",
        color: "#fff"}}>

            <h2 style={{ margin: 0 }}>🎬 Movie App</h2>
                <div style={{ display:"flex", gap:"40px"}}>
                   <Link style={{ color: "#fff", textDecoration: "none" }} to="/">
          Home</Link>
            <Link style={{ color: "#fff", textDecoration: "none" }} to="/favorites">
          Favorites ❤️
        </Link>
                </div>




        </nav>
    )

}
export  default Navbar;