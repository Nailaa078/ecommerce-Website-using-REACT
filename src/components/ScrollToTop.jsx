import { useEffect } from "react";
import { useLocation } from "react-router-dom";

function ScrollToTop() {
  const { pathname } = useLocation(); // get current URL path

  useEffect(() => {
    window.scrollTo(0, 0); // scroll to top-left
  }, [pathname]); // run whenever path changes

  return null; // this component doesn't render anything
}

export default ScrollToTop;
