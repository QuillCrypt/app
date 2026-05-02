import { useMediaQuery } from '../../hooks/useMediaQuery';
import { isMobile } from '../../utils/platform';
import ProfileMobile from './Mobile';
import ProfileDesktop from './Desktop';

const ProfilePage = () => {
  const isDesktopQuery = useMediaQuery('(min-width: 768px)');
  const showDesktop = isDesktopQuery && !isMobile();

  return showDesktop ? <ProfileDesktop /> : <ProfileMobile />;
};

export default ProfilePage;
