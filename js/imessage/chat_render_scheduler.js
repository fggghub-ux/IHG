(function (localValue1) {
  'use strict';

  function localValue2(localValue3, localValue4 = () => true, localValue5 = 80) {
    let localValue6 = null,
      localValue7 = null,
      localValue8 = -Infinity,
      localValue9 = false;
    function localValue10() {
      if (localValue6 !== null) localValue1.clearTimeout(localValue6);
      if (localValue7 !== null) localValue1.cancelAnimationFrame?.(localValue7);
      localValue6 = localValue7 = null;
    }
    function localValue11() {
      localValue10();
      if (localValue9 || !localValue4()) return;
      return localValue8 = Date.now(), localValue3();
    }
    function localValue12() {
      if (localValue9 || localValue6 !== null || localValue7 !== null || !localValue4()) return;
      const localValue13 = () => {
          localValue6 = null;
          if (localValue9 || !localValue4()) return;
          if (localValue1.requestAnimationFrame) localValue7 = localValue1.requestAnimationFrame(() => {
            localValue7 = null, localValue11();
          });else localValue6 = localValue1.setTimeout(localValue11, 0);
        },
        localValue14 = Math.max(0, localValue5 - (Date.now() - localValue8));
      if (localValue14) localValue6 = localValue1.setTimeout(localValue13, localValue14);else localValue13();
    }
    return {
      schedule: localValue12,
      flush: localValue11,
      cancel: localValue10,
      dispose() {
        localValue10(), localValue9 = true;
      }
    };
  }
  localValue1.U2ChatRenderScheduler = {
    create: localValue2
  };
})(window);
