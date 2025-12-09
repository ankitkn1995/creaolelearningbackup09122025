import React, { useEffect, useRef } from 'react';

const useRenderCount = () => {
  const renderCount = useRef(1);
  console.log(renderCount)
  useEffect(() => {renderCount.current ++});
   return renderCount.current
};

export default useRenderCount;
