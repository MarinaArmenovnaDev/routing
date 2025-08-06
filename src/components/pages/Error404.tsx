import {PATH} from "../../routes/router.tsx";
import {useNavigate} from "react-router-dom";
import {useEffect} from "react";

export const Error404 = () => {
    const navigate = useNavigate();

    useEffect(() => {
        navigate(PATH.ERROR, {replace: true});
    }, [navigate]);

    return <div>Error404</div>;
}
