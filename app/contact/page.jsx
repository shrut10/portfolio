import { permanentRedirect } from 'next/navigation';

export default function Contact() {
  permanentRedirect('/about#contact');
}
