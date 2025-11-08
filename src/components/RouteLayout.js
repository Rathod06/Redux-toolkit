import { Outlet } from "react-router-dom";
import NavBar from "./NavBarPanel";
import { Provider } from "react-redux";
import  store from '../store/store';


const RouteLayout = () => {
    return (
        <>
            <center>
                <Provider store = {store}>
                    <NavBar />
                    < main>
                        <Outlet />
                    </main>
                </Provider>
            </center>

        </>
    )

}
export default RouteLayout;