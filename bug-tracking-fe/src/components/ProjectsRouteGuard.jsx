import { Navigate } from 'react-router-dom';
import { USER_ROLES } from '../constants/enums';
import { ROUTES } from '../constants/routes';
import { useAuth } from '../context/AuthContext';

const ProjectsRouteGuard = ({ children }) => {
    const { user } = useAuth();

    // Block TESTER from accessing Projects
    if (user?.role === USER_ROLES.TESTER) {
        return <Navigate to={ROUTES.OVERVIEW} replace />;
    }

    return children;
};

export default ProjectsRouteGuard;

