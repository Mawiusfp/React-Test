import Counter from "./Counter";
import ApiWidget from "./ApiWidget";
import './Body.css'

function Body({ setIsLoggedIn }) {

    return (
        <>
            <div className="body-container">
                <Counter/>
                <div className="images-container">
                    <img src="https://i.natgeofe.com/k/771ecd45-98e6-463e-9bc7-babd821853d3/red-panda-cub.jpg?wp=1&w=1084.125&h=1044.75" alt="Red Panda 1" />
                    <img src="https://www.sfzoo.org/wp-content/uploads/2025/07/Red-panda-Little-mebo_NC5_resize-crop.jpg" alt="Red Panda 2" />
                    <img src="https://gvzoo.com/cms-data/gallery/blog/animals/red-panda/red-panda---banner.jpg" alt="Red Panda 3" />
                </div>
                <ApiWidget/>
            </div>
        </>
    );

}

export default Body