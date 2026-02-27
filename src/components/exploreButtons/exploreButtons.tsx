import "./exploreButtons.css";
import { useState } from "react";

interface ExploreButtonsProps {
  selectCoures: (pick: string) => void;
}

const ExploreButtons = ({ selectCoures }: ExploreButtonsProps) => {
  const [active, setActive] = useState<string | null>(null);

  const buttons = [
    "all",
    "Appetizers",
    "Starters",
    "Main Courses",
    "Side dishes",
    "Desserts",
  ];

  return (
    <div className="explore-buttons-parent">
      {buttons.map((btn) => (
        <button
          key={btn}
          className={`button ${active === btn ? "active" : ""}`}
          onClick={() => {
            setActive(btn);
            selectCoures(btn);
          }}
        >
          {btn.toUpperCase()}
        </button>
      ))}
    </div>
  );
};

export default ExploreButtons;
