import { useMediaQuery } from '../../hooks/useMediaQuery';
import { isMobile } from '../../utils/platform';
import SettingsMobile from './Mobile';
import SettingsDesktop from './Desktop';

const SettingsPage = () => {
  const isDesktopQuery = useMediaQuery('(min-width: 768px)');
  const showDesktop = isDesktopQuery && !isMobile();

  return showDesktop ? <SettingsDesktop /> : <SettingsMobile />;
};

export default SettingsPage;
