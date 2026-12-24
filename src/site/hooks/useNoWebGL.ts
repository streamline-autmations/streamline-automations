import { useEffect, useState } from 'react';

let supported: boolean | undefined;

/** three.js throws without WebGL2, which would take the whole page down. Probed once. */
function hasWebGL() {
  if (supported === undefined) {
    const gl = document.createElement('canvas').getContext('webgl2');
    supported = Boolean(gl);
    gl?.getExtension('WEBGL_lose_context')?.loseContext();
  }
  return supported;
}

/** True when WebGL should NOT load: reduced motion, or a browser without WebGL2. */
export function useNoWebGL() {
  const [blocked, setBlocked] = useState(
    () => window.matchMedia('(prefers-reduced-motion: reduce)').matches || !hasWebGL()
  );

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setBlocked(query.matches || !hasWebGL());
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);

  return blocked;
}
