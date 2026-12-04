import {Link} from "react-router";

const NotFoundPage = () => { 
    return (
        <div>
            <h1>404</h1>
            <div>Page Not Found</div>
            <p>Sorry, the page you are looking for does not exist</p>
            <Link to="/">Go back to home</Link>
        </div>
    )
}

export default  NotFoundPage;
