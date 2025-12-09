import React, { useEffect, useState } from 'react';

const useCurrentWindowSize = () => {
  const [sizes, setSizes] = useState({
    width: window.innerWidth,
    height: window.innerHeight,
  });

  useEffect(() => {
    function resizeWindow() {
      setSizes({ width: window.innerWidth, height: window.innerHeight });
    }
    window.addEventListener('resize', resizeWindow);

    return () => window.removeEventListener('resize',resizeWindow);
  }, []);
  return sizes;
};

export default useCurrentWindowSize;
