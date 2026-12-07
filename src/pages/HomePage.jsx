
import { useNavigate } from "react-router-dom";
import HeroBanner from "../components/HeroBanner";
import CollectionsSection from "../components/CollectionsSection";
import FramesByPurpose from "../components/FramesByPurpose";
import { HERO_SLIDES, FRAME_ITEMS, PURPOSE_CARDS } from "../data/eyewearData";

export default function HomePage() {
  const navigate = useNavigate();

  const handleSelectPurpose = (purposeId) => {
    navigate(`/store?purpose=${encodeURIComponent(purposeId)}`);
  };

  const handleSeeAllProducts = () => {
    navigate("/store");
  };

  return (
    <>
      <HeroBanner slides={HERO_SLIDES} intervalMs={4500} />
      <CollectionsSection
        frames={FRAME_ITEMS}
        onSeeAll={handleSeeAllProducts}
      />
      <FramesByPurpose
        cards={PURPOSE_CARDS}
        onSelectPurpose={handleSelectPurpose}
      />
    </>
  );
}