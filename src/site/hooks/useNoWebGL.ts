import { useEffect, useState } from 'react';

// Old drivers, remote desktops and switched-off acceleration have no WebGL. Without this check the
// 3D scene throws there and the error page replaces the whole page. Asked once: contexts are scarce.
let supported: boolean | undefined;
function hasWebGL() {
  if (supported === undefined) {
    const gl = document.createElement('canvas').getContext('webgl2');
    supported = Boolean(gl);
    gl?.getExtension('WEBGL_lose_context')?.loseContext();
  }
  return supported;
}

/** True when WebGL should NOT load: reduced-motion users, and browsers that cannot run it. */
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
