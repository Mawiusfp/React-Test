import './Logout.css'

function Logout({setIsLoggedIn}) {

    function logout() {
        setIsLoggedIn(false);
    }
    
    return (
        <div className="logout-button-container">
            <button className="logout-button" onClick={logout}>Logout</button>
        </div>
    );
}

export default Logout