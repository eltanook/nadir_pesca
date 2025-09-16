import { ScrollSpy } from '@/components/ScrollSpy';
import { ServicesOverview } from './about/components/ServicesOverview';

export default function Home() {
  return (
    <ScrollSpy>
      <ServicesOverview />
    </ScrollSpy>
  );
}

