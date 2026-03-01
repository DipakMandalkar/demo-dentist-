import { Helmet } from "react-helmet-async";

export function SEO() {
  const schemaData = {
    "@context": "https://schema.org",
    "@type": "Dentist",
    "name": "Gentle Smile Dental Care",
    "image": "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=800&q=80",
    "@id": "",
    "url": "https://gentlesmiledental.com",
    "telephone": "+91-9876543210",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Wagholi",
      "addressLocality": "Pune",
      "addressRegion": "MH",
      "postalCode": "412207",
      "addressCountry": "IN"
    },
    "openingHoursSpecification": {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday"
      ],
      "opens": "09:00",
      "closes": "20:00"
    }
  };

  return (
    <Helmet>
      <title>Gentle Smile Dental Care | Best Dentist in Pune</title>
      <meta name="description" content="Gentle Smile Dental Care in Pune offers painless root canal, dental implants, teeth whitening and smile design with modern technology. Book your appointment today." />
      <meta name="keywords" content="Dentist in Pune, Dental Clinic Pune, Root Canal Treatment, Dental Implants Pune, Teeth Whitening Pune, Smile Design Clinic" />
      <meta name="author" content="Gentle Smile Dental Care" />
      <meta name="robots" content="index, follow" />
      
      <meta property="og:title" content="Gentle Smile Dental Care - Best Dental Clinic in Pune" />
      <meta property="og:description" content="Modern dental treatments with advanced technology and painless care." />
      <meta property="og:image" content="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=1200&q=80" />
      <meta property="og:type" content="website" />
      
      <meta name="geo.region" content="IN-MH" />
      <meta name="geo.placename" content="Pune" />
      
      <script type="application/ld+json">{JSON.stringify(schemaData)}</script>
    </Helmet>
  );
}
