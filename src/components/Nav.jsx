import {Link} from "react-router-dom"

function Nav() {
    return (
        <nav>
        <Link to="/">Home</Link>
        <Link to="/users/mrbeast">Mr Beast</Link>
        <Link to="/users/kyliejenner">Kylie jenner</Link>
        <Link to="/users/musa">Musa</Link>
      </nav>
    )
}

export default Nav