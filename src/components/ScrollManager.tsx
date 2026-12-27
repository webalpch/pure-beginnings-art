import { useLayoutEffect, useRef } from "react";
import { useLocation, useNavigationType } from "react-router-dom";

/**
 * Place la page au bon endroit après chaque navigation :
 * - lien vers une page : en haut de la page
 * - lien vers une section (ex. /#tours) : sur la section
 * - bouton Retour / Suivant : le navigateur restaure lui-même la position
 */
const ScrollManager = () => {
  const { pathname, hash, key } = useLocation();
  const navigationType = useNavigationType();
  const previousPathname = useRef<string | null>(null);

  useLayoutEffect(() => {
    const isFirstLoad = previousPathname.current === null;
    const isSamePage = previousPathname.current === pathname;
    previousPathname.current = pathname;

    if (navigationType === "POP" && !(isFirstLoad && hash)) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const behavior: ScrollBehavior = isSamePage && !reduceMotion ? "smooth" : "instant";
    const target = hash ? document.getElementById(decodeURIComponent(hash.slice(1))) : null;

    if (target) {
      target.scrollIntoView({ behavior });
    } else {
      window.scrollTo({ top: 0, behavior });
    }
  }, [pathname, hash, key, navigationType]);

  return null;
};

export default ScrollManager;
