import { useState } from "react";
import OrganizationLab from "./OrganizationLab";
import FreeformLab from "./FreeformLab";

export default function App() {
  const [freeform, setFreeform] = useState(false);
  return freeform ? (
    <>
      <FreeformLab />
      <button
        className="return-organization"
        onClick={() => {
          if (
            window.confirm(
              "Return to the organization canvas? Save or export freeform edits first.",
            )
          )
            setFreeform(false);
        }}
      >
        ← Organization canvas
      </button>
    </>
  ) : (
    <OrganizationLab onFreeform={() => setFreeform(true)} />
  );
}
