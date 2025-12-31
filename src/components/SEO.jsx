import React from 'react';
import { Helmet } from 'react-helmet-async';

const SEO = ({ title, description, keywords, image }) => {
    const siteName = "Senakod Hotel";
    const defaultDescription = "Experience luxury and comfort at Senakod Hotel in Ho, Ghana. Modern rooms, conference facilities, and excellent hospitality.";
    const defaultImage = "/assets/hero_building.jpg";

    const fullTitle = title ? `${title} | ${siteName}` : siteName;
    const metaDescription = description || defaultDescription;
    const metaImage = image || defaultImage;

    // JSON-LD Structured Data for LocalBusiness/Hotel
    const structuredData = {
        "@context": "https://schema.org",
        "@type": "Hotel",
        "name": "Senakod Hotel",
        "image": [
            "https://senakodhotel.com/assets/hero_building.jpg",
            "https://senakodhotel.com/assets/logo.jpeg"
        ],
        "address": {
            "@type": "PostalAddress",
            "streetAddress": "Barracks NewTown",
            "addressLocality": "Ho",
            "addressRegion": "Volta Region",
            "addressCountry": "GH"
        },
        "telephone": "+233543010406",
        "priceRange": "$$",
        "description": metaDescription,
        "url": "https://senakodhotel.com"
    };

    return (
        <Helmet>
            {/* Standard Meta Tags */}
            <title>{fullTitle}</title>
            <meta name="description" content={metaDescription} />
            <meta name="keywords" content={keywords || "hotel, accommodation, Ho, Ghana, luxury hotel, Senakod, conference room, lodging"} />
            <meta name="viewport" content="width=device-width, initial-scale=1.0" />

            {/* Open Graph / Facebook */}
            <meta property="og:type" content="website" />
            <meta property="og:title" content={fullTitle} />
            <meta property="og:description" content={metaDescription} />
            <meta property="og:image" content={metaImage} />
            <meta property="og:site_name" content={siteName} />

            {/* Twitter */}
            <meta name="twitter:card" content="summary_large_image" />
            <meta name="twitter:title" content={fullTitle} />
            <meta name="twitter:description" content={metaDescription} />
            <meta name="twitter:image" content={metaImage} />

            {/* Structured Data (JSON-LD) */}
            <script type="application/ld+json">
                {JSON.stringify(structuredData)}
            </script>
        </Helmet>
    );
};

export default SEO;
