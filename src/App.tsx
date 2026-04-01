import { useState, useEffect, useCallback } from "react";
import { HotTable } from "@handsontable/react-wrapper";
import { registerAllModules } from "handsontable/registry";
import "handsontable/styles/handsontable.css";
import "handsontable/styles/ht-theme-main.css";

registerAllModules();

const DATA = [
  ["Apple", 1, "Fruit"],
  ["Banana", 2, "Fruit"],
  ["Carrot", 3, "Vegetable"],
  ["Daikon", 4, "Vegetable"],
  ["Eggplant", 5, "Vegetable"],
];

/**
 * Simulate the actual project's pattern:
 * - ResizeObserver / window resize causes setState
 * - HotTable re-renders with renderAllRows as a computed prop
 * - Various other props that change on resize
 */
export function App() {
  // Simulates useMobileViewportWidth — state changes on resize
  const [viewportWidth, setViewportWidth] = useState(window.innerWidth);

  useEffect(() => {
    const handler = () => setViewportWidth(window.innerWidth);
    window.addEventListener("resize", handler);
    return () => window.removeEventListener("resize", handler);
  }, []);

  // Simulates shouldOptimizeForMobile — computed from props/state
  const isMobile = viewportWidth < 768;
  const shouldRenderAllRows = isMobile;

  // Simulates dynamic height calculation
  const hotHeight = `calc(100vh - 200px)`;

  // Simulates afterChange callback (recreated on each render in actual code)
  const afterChange = useCallback(() => {}, []);

  return (
    <div style={{ padding: 20 }}>
      <h1>renderAllRows resize bug</h1>
      <p>
        Viewport: {viewportWidth}px | isMobile: {String(isMobile)} |
        renderAllRows: {String(shouldRenderAllRows)}
      </p>
      <p>Resize the browser window across the 768px boundary to toggle renderAllRows.</p>

      <HotTable
        data={DATA}
        colHeaders={["Name", "ID", "Category"]}
        rowHeaders={true}
        width="100%"
        height={hotHeight}
        renderAllRows={shouldRenderAllRows}
        renderAllColumns={true}
        fixedRowsTop={1}
        fixedColumnsLeft={1}
        viewportRowRenderingOffset={isMobile ? undefined : 10}
        afterChange={afterChange}
        stretchH="none"
        autoWrapRow={true}
        autoWrapCol={true}
        readOnly={false}
        licenseKey="non-commercial-and-evaluation"
      />
    </div>
  );
}
