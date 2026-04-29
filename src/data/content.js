import {
  Building2,
  Camera,
  GoalIcon,
  Landmark,
  MessagesSquare,
  Mountain,
  Send,
  UtensilsCrossed,
} from 'lucide-react'
import mizoramPic from '../Pics/Mizoram.jpeg'
import lucknowPic from '../Pics/Bada Imambada Lucknow Up.jpeg'
import delhiPic from '../Pics/REDFort Delhi.jpg'
import agraPic from '../Pics/Agra UP.jpg'
import punjabPic from '../Pics/Punjab.jpg'
import manaliPic from '../Pics/Hademba Temple Manali HP.jpg'
import ChennaiPic from '../Pics/Chennai.jpg'
import RajasthanPic from '../Pics/Rajasthan.jpg'
import GoaPic from '../Pics/Goa.jpg'
import OnePic from '../Image/One.jpg'
import TwoPic from '../Image/Two.jpg'
import ThreePic from '../Image/Three.jpg'
import FourPic from '../Image/Four.jpg'
import FivePic from '../Image/Five.jpg'
import SixPic from '../Image/Six.jpg'
import SevenPic from '../Image/Seven.jpg'
import EightPic from '../Image/Eight.jpg'
import NinePic from '../Image/Nine.jpg'
import TenPic from '../Image/Ten.webp'
import ElevenPic from '../Image/Eleven.jpeg'


export const navLinks = [
  { id: 'destinations', label: 'Destinations' },
  { id: 'experiences', label: 'Experiences' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'testimonials', label: 'Reviews' },
]

export const destinations = [
  {
    title: 'Mizoram',
    description:
      'A peaceful hill destination known for lush green landscapes, waterfalls, and scenic valleys.',
    image: mizoramPic,
  },
  {
    title: 'Lucknow',
    description:
      'Bara Imambara reflects Lucknow’s royal heritage with grand halls and the famous Bhool Bhulaiya maze.',
    image: lucknowPic,
  },
  {
    title: 'Delhi',
    description:
      'The Red Fort in Delhi showcases the grandeur of Mughal history with majestic walls and timeless architecture.',
    image: delhiPic,
  },
  {
    title: 'Agra',
    description:
      'Agra is home to the iconic Taj Mahal, a world-famous monument of love and exquisite marble craftsmanship.',
    image: agraPic,
  },
  {
    title: 'Punjab',
    description:
      'Punjab offers rich culture and devotion, highlighted by the Golden Temple’s peaceful and spiritual atmosphere.',
    image: punjabPic,
  },
  {
    title: 'Manali',
    description:
      'Manali blends mountain beauty with tradition, where the Hidimba Devi Temple sits quietly among cedar forests.',
    image: manaliPic,
  },
  {
    title: 'Channai',
    description:
      'Channai offers a vibrant mix of modernity and tradition, with bustling markets and historic temples.',
    image: ChennaiPic,
  },
  {
    title: 'Rajasthan',
    description:
      'Rajasthan captivates with its royal palaces, vibrant culture, and stunning desert landscapes.',
    image: RajasthanPic,
  },
  {
    title: 'Goa',
    description:
      'Goa offers a unique blend of history, culture, and natural beauty.',
    image: GoaPic,
  },
]

export const experiences = [
  {
    title: 'Mountain Adventures',
    description: 'Trek scenic ridges and chase sunrise views in India’s highlands.',
    icon: Mountain,
  },
  {
    title: 'Cultural Tours',
    description:
      'Walk through palaces, museums, and ancient neighborhoods rich in stories.',
    icon: Landmark,
  },
  {
    title: 'City Escapes',
    description: 'Discover chic cafes, architecture, and local neighborhoods in style.',
    icon: Building2,
  },
  {
    title: 'Food Trails',
    description: 'Taste regional flavors from bustling street markets to fine dining.',
    icon: UtensilsCrossed,
  },
]

export const galleryImages = [

  lucknowPic,
  delhiPic,
  agraPic,
  manaliPic,
  OnePic,
  TwoPic,
  ThreePic,
  FourPic,
  FivePic,
  SixPic,
  SevenPic,
  EightPic,
  NinePic,
  TenPic,
  ElevenPic,

]

export const testimonials = [
  {
    name: 'Aarav Mehta',
    location: 'Mumbai',
    image:
      'https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&w=200&q=80',
    review:
      'Every detail felt curated. From Sikkim’s monasteries to Kolkata’s streets, it was seamless and memorable.',
  },
  {
    name: 'Priya Nair',
    location: 'Bengaluru',
    image:
      'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80',
    review:
      'The itinerary balanced comfort and adventure perfectly. I loved how effortless planning became.',
  },
  {
    name: 'Rohan Kapoor',
    location: 'Delhi',
    image:
      'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=200&q=80',
    review:
      'Hyderabad and Lucknow food trails were incredible. Stylish stays, great local insights, zero stress.',
  },
  {
    name: 'Sneha Das',
    location: 'Kolkata',
    image:
      'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80',
    review:
      'A premium travel experience that still felt authentic. The gallery-worthy moments were endless.',
  },
]

export const footerLinks = ['About', 'Contact', 'Privacy']

export const socialLinks = [
  { label: 'Instagram', href: 'https://instagram.com', icon: Camera },
  { label: 'Facebook', href: 'https://facebook.com', icon: MessagesSquare },
  { label: 'Twitter', href: 'https://x.com', icon: Send },
]
