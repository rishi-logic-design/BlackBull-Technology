import { useCallback, useEffect } from "react";

export const useScrollToTop = () => {
  const forceScrollToTop = useCallback(() => {
    // Stop Lenis if it exists
    if (window.lenis) {
      window.lenis.stop();
      window.lenis.scrollTo(0, { immediate: true });
    }

    // Multiple scroll reset methods
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
    window.scrollTo(0, 0);

    // Force scroll with different methods
    try {
      window.scroll({
        top: 0,
        left: 0,
        behavior: "auto",
      });
    } catch (e) {
      // Fallback silently
    }

    // Set scroll behavior to auto temporarily
    document.documentElement.style.scrollBehavior = "auto";
    document.body.style.scrollBehavior = "auto";
    
    // Reset scroll restoration
    if ("scrollRestoration" in history) {
      history.scrollRestoration = "manual";
    }

    // Additional viewport reset
    try {
      window.scrollTo({ top: 0, left: 0, behavior: "auto" });
    } catch (e) {
      // Fallback silently
    }

    // Reset styles after a brief delay
    setTimeout(() => {
      document.documentElement.style.scrollBehavior = "";
      document.body.style.scrollBehavior = "";
      if (window.lenis) {
        window.lenis.start();
      }
    }, 50);
  }, []);

  // Handle page visibility change
  useEffect(() => {
    const handleVisibilityChange = () => {
      if (!document.hidden) {
        setTimeout(() => {
          forceScrollToTop();
        }, 100);
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => document.removeEventListener('visibilitychange', handleVisibilityChange);
  }, [forceScrollToTop]);

  return { forceScrollToTop };
};