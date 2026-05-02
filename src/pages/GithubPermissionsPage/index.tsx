import { useMediaQuery } from '../../hooks/useMediaQuery';
import { isMobile } from '../../utils/platform';
import GithubPermissionsMobile from './Mobile';
import GithubPermissionsDesktop from './Desktop';

const GithubPermissionsPage = () => {
  const isDesktopQuery = useMediaQuery('(min-width: 768px)');
  const showDesktop = isDesktopQuery && !isMobile();

  return showDesktop ? <GithubPermissionsDesktop /> : <GithubPermissionsMobile />;
};

export default GithubPermissionsPage;
