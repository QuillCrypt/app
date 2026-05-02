import { useNavigate } from 'react-router-dom';

const WelcomePage = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-background text-on-surface font-body-md antialiased min-h-screen flex items-center justify-center overflow-hidden relative">
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[80vw] max-w-[800px] max-h-[800px] bg-primary-container/5 rounded-full blur-[100px]"></div>
      </div>
      
      <main className="relative z-10 flex flex-col items-center justify-center p-margin-mobile md:p-margin-desktop w-full max-w-3xl text-center">
        <div className="relative w-64 h-64 md:w-80 md:h-80 mb-xl flex items-center justify-center">
          <div className="absolute inset-0 border border-surface-variant/50 rounded-full animate-[spin_60s_linear_infinite]"></div>
          <div className="absolute inset-lg border border-outline-variant/30 rounded-full animate-[spin_40s_linear_infinite_reverse]"></div>
          <img 
            alt="ChatApp Brand Illustration" 
            className="relative z-10 w-3/4 h-3/4 object-contain drop-shadow-[0_20px_40px_rgba(0,0,0,0.5)]" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuA63soKKAubFiB2kIkelROFDCUvcQV-X6ggxzZLxY5xWzg8y9w5dK7_CxZGjQsDgyDpnlTwjhIpd0bWCH5t1TZ1Ri3zZ7aWEmULx2_M6TJKQxzLc4ktIm2YdB6rdTlYx289JdVg2iRsuMi230SfpN5DNlxYqfCwBSLR7x4TRi26JlFuUdLVD59qNiM47dyPO9tiskT0xN1UrPDuqP0du_3DFXkqrwNveofXktOHJjbg_RmtJcs2lDivYU5M4zJcU5jIKVZofwO1Tg0"
          />
        </div>

        <h1 className="font-display text-display text-on-surface mb-sm">
          Welcome to QuillCrypt
        </h1>
        <p className="font-body-lg text-body-lg text-on-surface-variant mb-xl max-w-lg mx-auto">
          Experience lightning-fast, deeply secure messaging engineered for professional teams. Connect seamlessly, collaborate efficiently, and communicate with absolute confidence.
        </p>

        <button 
          onClick={() => navigate('/login')}
          className="bg-primary-container text-on-primary-container font-label-md text-label-md px-xl py-md rounded-full hover:bg-primary-fixed hover:-translate-y-1 transition-all duration-300 flex items-center gap-sm group shadow-[0_4px_20px_rgba(65,149,225,0.15)] hover:shadow-[0_8px_30px_rgba(65,149,225,0.3)]"
        >
          Get Started
          <span className="material-symbols-outlined text-[18px] group-hover:translate-x-1 transition-transform duration-300 icon-fill">
            arrow_forward
          </span>
        </button>

        <div className="mt-xl pt-xl flex items-center justify-center gap-md font-label-sm text-label-sm text-outline">
          <a className="hover:text-primary transition-colors" href="#">Privacy Policy</a>
          <span className="w-1 h-1 rounded-full bg-outline-variant"></span>
          <a className="hover:text-primary transition-colors" href="#">Terms of Service</a>
        </div>
      </main>
    </div>
  );
};

export default WelcomePage;
