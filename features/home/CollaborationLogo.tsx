'use client';

import { useState } from 'react';

export function CollaborationLogo({ name, src }: { name: string; src: string }) {
  const [failed, setFailed] = useState(false);

  if (failed) return <span>{name}</span>;

  return (
    <picture>
      <img
        src={src}
        alt={name}
        ref={(image) => {
          if (image?.complete && image.naturalWidth === 0) setFailed(true);
        }}
        onError={() => setFailed(true)}
        referrerPolicy="no-referrer"
      />
    </picture>
  );
}
