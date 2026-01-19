import CarouselSection from "./CarouselSection.jsx";
import Administration from './Administration.jsx'
import LatestNotice from "./LatestNotice.jsx";
import PrincipalSpeech from "../PrincipalSpeech/PrincipalSpeech.jsx"
export default function Home() {
  return (
    <div className="">
      <LatestNotice />
      <CarouselSection />
      <PrincipalSpeech/>
      <Administration/>
    </div>
  );
}
