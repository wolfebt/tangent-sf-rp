import React, { useState, useEffect, useRef, useCallback, useMemo } from 'react';

const MeasuredVirtualRow = ({ itemKey, top, minHeight, onMeasure, children }) => {
  const rowRef = useRef(null);

  useEffect(() => {
    const el = rowRef.current;
    if (!el || !onMeasure) return;

    const reportHeight = (measured) => {
      const h = measured || el.offsetHeight;
      if (h > 0) {
        onMeasure(itemKey, h);
      }
    };

    reportHeight(el.offsetHeight);

    if (typeof ResizeObserver === 'undefined') return undefined;
    const ro = new ResizeObserver((entries) => {
      const entry = entries[0];
      const boxHeight = entry?.borderBoxSize?.[0]?.blockSize ?? entry?.contentRect?.height;
      reportHeight(boxHeight || el.offsetHeight);
    });
    ro.observe(el);

    return () => {
      ro.disconnect();
    };
  }, [itemKey, onMeasure]);

  return (
    <div
      ref={rowRef}
      style={{
        position: 'absolute',
        top: `${top}px`,
        left: 0,
        right: 0,
        minHeight: `${minHeight}px`,
        boxSizing: 'border-box'
      }}
    >
      {children}
    </div>
  );
};

/**
 * High-performance virtualized list component for rendering large datasets at 60 FPS.
 * Uses viewport measurement, requestAnimationFrame throttled scroll tracking,
 * and absolute positioning for smooth scrolling without DOM inflation.
 */
export const VirtualizedList = ({
  items = [],
  itemHeight = 76,
  variableHeight = false,
  renderItem,
  containerClassName = "flex-1 overflow-y-auto p-4 space-y-2 bg-slate-950/40",
  overscan = 5,
  getKey = (item, index) => item?.id || item?.name || index,
  resetScrollDeps = [],
  header = null,
  contentMinWidth = undefined,
  scrollContainerRef = null,
  onContainerScroll = null
}) => {
  const containerRef = useRef(null);
  const [scrollTop, setScrollTop] = useState(0);
  const [viewportHeight, setViewportHeight] = useState(400);
  const animationFrameIdRef = useRef(null);
  const measuredHeightsRef = useRef(new Map());
  const lastWidthRef = useRef(0);
  const measureRafRef = useRef(null);
  const [measureVersion, setMeasureVersion] = useState(0);

  const scheduleMeasureBump = useCallback(() => {
    if (measureRafRef.current) return;
    measureRafRef.current = requestAnimationFrame(() => {
      measureRafRef.current = null;
      setMeasureVersion((v) => v + 1);
    });
  }, []);

  const handleRowMeasure = useCallback((key, height) => {
    if (!variableHeight || !(height > 0)) return;
    const prev = measuredHeightsRef.current.get(key);
    if (prev === undefined || Math.abs(height - prev) >= 1) {
      measuredHeightsRef.current.set(key, height);
      scheduleMeasureBump();
    }
  }, [variableHeight, scheduleMeasureBump]);

  const setRefs = useCallback((node) => {
    containerRef.current = node;
    if (scrollContainerRef) {
      if (typeof scrollContainerRef === 'function') {
        scrollContainerRef(node);
      } else {
        scrollContainerRef.current = node;
      }
    }
  }, [scrollContainerRef]);

  // Measure viewport height (and width changes for variableHeight) dynamically
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    lastWidthRef.current = el.clientWidth || 0;

    const updateHeight = () => {
      if (!el) return;
      setViewportHeight(el.clientHeight || 400);
      if (variableHeight) {
        const nextWidth = el.clientWidth || 0;
        if (Math.abs(nextWidth - lastWidthRef.current) >= 1) {
          lastWidthRef.current = nextWidth;
          measuredHeightsRef.current.clear();
          setMeasureVersion((v) => v + 1);
        }
      }
    };

    updateHeight();

    if (typeof ResizeObserver === 'undefined') return undefined;
    const resizeObserver = new ResizeObserver(() => {
      updateHeight();
    });
    resizeObserver.observe(el);

    return () => {
      resizeObserver.disconnect();
    };
  }, [variableHeight]);

  // Reset scroll to top when dependencies change (e.g. search filter changes)
  useEffect(() => {
    if (variableHeight) {
      measuredHeightsRef.current.clear();
      setMeasureVersion((v) => v + 1);
    }
    if (containerRef.current) {
      containerRef.current.scrollTop = 0;
      setScrollTop(0);
    }
  }, resetScrollDeps);

  // Throttled scroll handler using requestAnimationFrame
  const handleScroll = useCallback((e) => {
    const currentScrollTop = e.target.scrollTop;
    if (onContainerScroll) {
      onContainerScroll(e);
    }
    if (animationFrameIdRef.current) {
      cancelAnimationFrame(animationFrameIdRef.current);
    }
    animationFrameIdRef.current = requestAnimationFrame(() => {
      setScrollTop(currentScrollTop);
    });
  }, [onContainerScroll]);

  useEffect(() => {
    return () => {
      if (animationFrameIdRef.current) {
        cancelAnimationFrame(animationFrameIdRef.current);
      }
      if (measureRafRef.current) {
        cancelAnimationFrame(measureRafRef.current);
      }
    };
  }, []);

  const totalItems = items.length;

  const offsets = useMemo(() => {
    if (!variableHeight) return null;
    const arr = new Array(totalItems + 1);
    arr[0] = 0;
    for (let i = 0; i < totalItems; i++) {
      const key = getKey(items[i], i);
      const h = measuredHeightsRef.current.get(key) ?? itemHeight;
      arr[i + 1] = arr[i] + h;
    }
    return arr;
  }, [variableHeight, items, totalItems, itemHeight, getKey, measureVersion]);

  const totalHeight = variableHeight ? offsets[totalItems] : totalItems * itemHeight;

  let startIndex = 0;
  let endIndex = totalItems;

  if (variableHeight && totalItems > 0) {
    // Binary search for first index where offsets[i + 1] > scrollTop
    let lo = 0;
    let hi = totalItems - 1;
    let firstVisible = totalItems;
    while (lo <= hi) {
      const mid = (lo + hi) >> 1;
      if (offsets[mid + 1] > scrollTop) {
        firstVisible = mid;
        hi = mid - 1;
      } else {
        lo = mid + 1;
      }
    }
    startIndex = Math.max(0, firstVisible - overscan);

    // Binary search for first index where offsets[i] >= scrollTop + viewportHeight
    const viewportBottom = scrollTop + viewportHeight;
    lo = firstVisible < totalItems ? firstVisible : 0;
    hi = totalItems;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (offsets[mid] >= viewportBottom) {
        hi = mid;
      } else {
        lo = mid + 1;
      }
    }
    endIndex = Math.min(totalItems, lo + overscan);
  } else {
    startIndex = Math.max(0, Math.floor(scrollTop / itemHeight) - overscan);
    endIndex = Math.min(totalItems, Math.ceil((scrollTop + viewportHeight) / itemHeight) + overscan);
  }

  const visibleItems = items.slice(startIndex, endIndex);

  return (
    <div
      ref={setRefs}
      onScroll={handleScroll}
      className={containerClassName}
      style={{ position: 'relative' }}
    >
      <div style={{ minWidth: contentMinWidth || '100%', width: '100%' }}>
        {header}
        {totalItems === 0 ? null : (
          <div style={{ height: totalHeight, width: '100%', position: 'relative' }}>
            {visibleItems.map((item, index) => {
              const actualIndex = startIndex + index;
              const top = variableHeight ? offsets[actualIndex] : actualIndex * itemHeight;
              const key = getKey(item, actualIndex);

              if (variableHeight) {
                return (
                  <MeasuredVirtualRow
                    key={key}
                    itemKey={key}
                    top={top}
                    minHeight={itemHeight}
                    onMeasure={handleRowMeasure}
                  >
                    {renderItem(item, actualIndex)}
                  </MeasuredVirtualRow>
                );
              }

              return (
                <div
                  key={key}
                  style={{
                    position: 'absolute',
                    top: `${top}px`,
                    left: 0,
                    right: 0,
                    height: `${itemHeight}px`,
                    boxSizing: 'border-box'
                  }}
                >
                  {renderItem(item, actualIndex)}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
