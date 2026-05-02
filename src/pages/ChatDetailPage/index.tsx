import { useMediaQuery } from '../../hooks/useMediaQuery';
import ChatDetailMobile from './Mobile';
import ChatDetailDesktop from './Desktop';

const ChatDetailPage = () => {
  const isDesktop = useMediaQuery('(min-width: 768px)');
  return isDesktop ? <ChatDetailDesktop /> : <ChatDetailMobile />;
};

export default ChatDetailPage;
