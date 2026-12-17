import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Dolphins from '@/components/Dolphins';
import Rooms from '@/components/Rooms';
import Pools from '@/components/Pools';
import Eat from '@/components/Eat';
import Around from '@/components/Around';
import Book from '@/components/Book';
import Motion from '@/components/Motion';
export default function Page() {
  return (<><a className="skip" href="#dolphins">Skip to content</a><Header /><main id="top"><Hero /><Dolphins /><Rooms /><Pools /><Eat /><Around /><Book /></main><Motion /></>);
}
