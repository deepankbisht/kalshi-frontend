import { Navbar } from "../components/Navbar";
import { Outlet } from "react-router-dom";

export function PageLayout(){
    return (<>
        <Navbar />
        <main>
            <Outlet />
        </main>
    </>)
}

