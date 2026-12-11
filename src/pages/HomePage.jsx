import Body from '../components/layout/Body.jsx';
import Intro from '../components/home/Intro.jsx';
import SportsTherapist from '../components/home/SportsTherapist.jsx';
import ReviewCarousel from '../components/home/ReviewCarousel.jsx';

export default function HomePage() {
  return (
    <Body>
      <Intro />
      <SportsTherapist />
      <ReviewCarousel />
    </Body>
  );
}
