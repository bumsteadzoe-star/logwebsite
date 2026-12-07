/*
  The eight real places from the old "Finds on Vouch" section
  (redesign-fixes.md §7a). Stored once here and imported everywhere the site
  needs an example place: the hero's top card, the autolog stacks, the
  network map and the closing cards.

  Photos are pre-sized 4:5 crops of src/assets/gallery2 (sRGB, noop image
  service), in src/assets/places.

  `member` and `date` stay empty until Zoe supplies real first names, with
  permission (N1). Never fill them with invented names: stamps say
  "Vouched" only until then.

  Place names and categories: Zoe to confirm (copy.md, Places).
*/
import matcha360 from "../assets/places/matcha-360.jpg";
import matcha640 from "../assets/places/matcha-640.jpg";
import normal360 from "../assets/places/normal-nyc-360.jpg";
import normal640 from "../assets/places/normal-nyc-640.jpg";
import normal1080 from "../assets/places/normal-nyc-1080.jpg";
import zorina360 from "../assets/places/zorina-360.jpg";
import zorina640 from "../assets/places/zorina-640.jpg";
import zorina1080 from "../assets/places/zorina-1080.jpg";
import toulouse360 from "../assets/places/toulouse-petite-360.jpg";
import toulouse399 from "../assets/places/toulouse-petite-399.jpg";
import punch360 from "../assets/places/punch-bowls-360.jpg";
import punch640 from "../assets/places/punch-bowls-640.jpg";
import punch1080 from "../assets/places/punch-bowls-1080.jpg";
import museo360 from "../assets/places/anahuacalli-360.jpg";
import museo640 from "../assets/places/anahuacalli-640.jpg";
import museo1080 from "../assets/places/anahuacalli-1080.jpg";
import lux360 from "../assets/places/luxembourg-360.jpg";
import lux640 from "../assets/places/luxembourg-640.jpg";
import lux1080 from "../assets/places/luxembourg-1080.jpg";
import vzork360 from "../assets/places/vzorkovna-360.jpg";
import vzork640 from "../assets/places/vzorkovna-640.jpg";
import vzork1080 from "../assets/places/vzorkovna-1080.jpg";

type Img = { src: string; width: number; height: number };

export type Place = {
	slug: string;
	name: string;
	category: string;
	city: string;
	/** Short city name for the cities list. */
	cityShort: string;
	/** What's in the photo, for alt text. */
	alt: string;
	/** Photo sizes, smallest first. Every one is a 4:5 crop. */
	photo: Img[];
	/** First name of the member who vouched for it. Only with permission (N1). */
	member?: string;
	/** When they vouched for it, e.g. "Dec 4". Only with permission (N1). */
	date?: string;
};

export const places: Place[] = [
	{
		slug: "matcha-house",
		name: "Cha Cha Matcha",
		category: "Café",
		city: "New York, NY",
		cityShort: "New York",
		alt: "An iced matcha and a small strawberry cake on a wooden bench",
		photo: [matcha360, matcha640],
	},
	{
		slug: "normal-nyc",
		name: "Normal NYC",
		category: "Shopping",
		city: "New York, NY",
		cityShort: "New York",
		alt: "Racks of vintage clothes on two floors of a bright shop",
		photo: [normal360, normal640, normal1080],
	},
	{
		slug: "zorina-nail-studio",
		name: "Zorina Nail Studio",
		category: "Beauty",
		city: "San Francisco, CA",
		cityShort: "San Francisco",
		alt: "A white and brass salon with a looping neon light",
		photo: [zorina360, zorina640, zorina1080],
	},
	{
		slug: "toulouse-petite",
		name: "Toulouse Petite",
		category: "Dinner",
		city: "Seattle, WA",
		cityShort: "Seattle",
		alt: "Sunlit tables and cane chairs by tall arched windows",
		photo: [toulouse360, toulouse399],
	},
	{
		slug: "santa-paula-punch-bowls",
		name: "Santa Paula Punch Bowls",
		category: "Hike",
		city: "Los Angeles, CA",
		cityShort: "Los Angeles",
		alt: "Friends on pale rock above a deep green swimming hole",
		photo: [punch360, punch640, punch1080],
	},
	{
		slug: "museo-anahuacalli",
		name: "Museo Anahuacalli",
		category: "Museum",
		city: "Mexico City",
		cityShort: "Mexico City",
		alt: "The dark volcanic stone front of Museo Anahuacalli under a blue sky",
		photo: [museo360, museo640, museo1080],
	},
	{
		slug: "jardin-du-luxembourg",
		name: "Jardin du Luxembourg",
		category: "Park",
		city: "Paris",
		cityShort: "Paris",
		alt: "Green park chairs on gravel in front of the Luxembourg Palace in autumn",
		photo: [lux360, lux640, lux1080],
	},
	{
		slug: "vzorkovna-club",
		name: "Vzorkovna Club",
		category: "Nightlife",
		city: "Prague",
		cityShort: "Prague",
		alt: "A painted ceiling over a foosball table in a dim club",
		photo: [vzork360, vzork640, vzork1080],
	},
];

/** srcset string for a place's photo sizes. */
export const srcset = (imgs: Img[]) => imgs.map((i) => `${i.src} ${i.width}w`).join(", ");
