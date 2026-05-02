import { useMediaQuery } from '../../hooks/useMediaQuery';
import { isMobile } from '../../utils/platform';
import ChatsMobile from './Mobile';
import ChatsDesktop from './Desktop';

const ChatsPage = () => {
  const isDesktopQuery = useMediaQuery('(min-width: 768px)');
  const showDesktop = isDesktopQuery && !isMobile();

  return showDesktop ? <ChatsDesktop /> : <ChatsMobile />;
};

export default ChatsPage;
