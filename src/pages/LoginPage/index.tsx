import { useMediaQuery } from '../../hooks/useMediaQuery';
import { isMobile } from '../../utils/platform';
import LoginMobile from './Mobile';
import LoginDesktop from './Desktop';

const LoginPage = () => {
  const isDesktopQuery = useMediaQuery('(min-width: 768px)');
  const showDesktop = isDesktopQuery && !isMobile();

  return showDesktop ? <LoginDesktop /> : <LoginMobile />;
};

export default LoginPage;
