import { useMediaQuery } from '../../hooks/useMediaQuery';
import { isMobile } from '../../utils/platform';
import WelcomeMobile from './Mobile';
import WelcomeDesktop from './Desktop';

const WelcomePage = () => {
  const isDesktopQuery = useMediaQuery('(min-width: 768px)');
  
  // Force mobile if we are on a mobile platform (Tauri)
  const showDesktop = isDesktopQuery && !isMobile();

  return showDesktop ? <WelcomeDesktop /> : <WelcomeMobile />;
};

export default WelcomePage;
