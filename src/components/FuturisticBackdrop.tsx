import React from 'react';

const FuturisticBackdrop = () => {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-background">
      <div className="ambient-backdrop ambient-depth absolute -inset-y-40 inset-x-0" />
    </div>
  );
};

export default FuturisticBackdrop;
