'use client';
import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

function LoadScriptOnRouteChange() {
  const pathname = usePathname();

  useEffect(() => {
    const scriptUrls = [
      '/assets/js/jquery-3.7.0.min.js',
      '/assets/js/popper.min.js',
      '/assets/js/bootstrap.min.js',
      '/assets/js/bsnav.min.js',
      '/assets/js/jquery.magnific-popup.min.js',
      '/assets/js/isotope.pkgd.min.js',
      '/assets/js/imagesloaded.pkgd.min.js',
      '/assets/js/wow.min.js',
      '/assets/js/count-to.js',
      '/assets/js/progress-bar.min.js',
      '/assets/js/jquery.easypiechart.js',
      '/assets/js/typed.js',
      '/assets/js/YTPlayer.min.js',
      '/assets/js/jquery.appear.js',
      '/assets/js/jquery.easing.min.js',
      '/assets/js/swiper-bundle.min.js',
      '/assets/js/active-class.js',
      '/assets/js/jquery-ui.min.js',
      '/assets/js/main.js'
    ];

    const scripts = [];

    const loadScripts = () => {
      scriptUrls.forEach(src => {
        const script = document.createElement('script');
        script.src = src;
        script.async = true;
        document.body.appendChild(script);
        scripts.push(script);
      });
    };

    // Delay to ensure the DOM is fully settled
    setTimeout(loadScripts, 150); // Or use requestAnimationFrame

    return () => {
      scripts.forEach(script => {
        if (document.body.contains(script)) {
          document.body.removeChild(script);
        }
      });
    };
  }, [pathname]);

  return null;
}

export default LoadScriptOnRouteChange;
