import { Download, MapPin } from "lucide-react";
import { SectionTitle } from "../components/SectionTitle";

const facts = [
  "Zimbabwe is a landlocked country in Southern Africa, between the Zambezi and Limpopo Rivers.",
  "It is bordered by South Africa, Botswana, Zambia and Mozambique.",
  "The name Zimbabwe comes from Great Zimbabwe, the ancient stone city and protected World Heritage Site near Masvingo.",
  "Lake Kariba, on the border between Zambia and Zimbabwe, is one of the world's largest man-made lakes by volume.",
  "Zimbabwe has 16 official languages and is known for its warm, welcoming people.",
  "Victoria Falls, one of the world's most spectacular waterfalls, forms part of the Zambezi River in the northwest.",
  "The landscape ranges from savannah and mopane woodland to the forests and mountains of the Eastern Highlands.",
  "Harare is a cosmopolitan capital with galleries, museums, markets and broad jacaranda-lined avenues.",
  "The Great Zimbabwe Ruins were built between the 13th and 15th centuries and remain one of Southern Africa's most important historic places.",
  "The mbira, sometimes called a thumb piano, has been played in Zimbabwe for more than 1,000 years.",
];
const activities = ["Hunting safaris", "Walking safaris", "Fishing — bass and bream", "Tracking rhino", "Wild dog encounters", "Meals in the bush", "Sundowners at picturesque locations"];
const holidays = ["Bulawayo and Matopos National Park", "Eastern Highlands of Zimbabwe", "Kariba Dam", "Mana Pools", "Masvingo and Great Zimbabwe", "Mozambique deep-sea fishing", "Victoria Falls"];
const downloads = [
  ["Firearms Information", "Firearms_Information.pdf"], ["Hunting Checklist", "Hunting_Checklist.pdf"], ["Visa and Medical Information", "VISA_and_Medical_Information.pdf"],
  ["South Africa SAPS 520", "South_Africa_SAPS_520.pdf"], ["US Customs Form 4457", "US_Customs_Form_4457.pdf"], ["Zimbabwe Firearms Temporary Import Permit", "Zimbabwe_Firearms_Temporary_Import_Permit.pdf"],
];

export function TravelInformationPage() {
  return <section className="page-panel travel-page"><SectionTitle>Travel Information</SectionTitle>
    <div className="travel-copy"><h2>Facts About Zimbabwe</h2><ul>{facts.map((fact) => <li key={fact}>{fact}</li>)}</ul></div>
    <div className="travel-split"><figure className="map-card"><img src="/images/SaveValleyLocation.webp" alt="Map showing Save Valley Conservancy in Zimbabwe" loading="lazy" /><figcaption><MapPin /><span><small>Our safari base</small><strong>Save Valley Conservancy</strong></span></figcaption></figure><div className="travel-activities"><h2>Activities</h2><ul>{activities.map((item) => <li key={item}>{item}</li>)}</ul><h2>Pre & Post Safari Holidays</h2><ol>{holidays.map((item) => <li key={item}>{item}</li>)}</ol></div></div>
    <div className="downloads"><h2>Travel forms and checklists</h2><p>Download the documents you need as you organise your trip.</p><div>{downloads.map(([label, file]) => <a key={file} href={`/information_files/${file}`} download><Download size={19} /><span>{label}</span></a>)}</div></div>
  </section>;
}
