import React, { useState } from 'react';

const useToggle = (defaultValue) => {
  const [toggle, setToggle] = useState(defaultValue);
  function toggleFunction(toggle) {
    setToggle((currentToggle) =>
      typeof toggle === 'boolean' ? toggle : !currentToggle
    );
  }
  return { toggle, toggleFunction };
};

export default useToggle;
