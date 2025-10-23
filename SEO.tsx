import React from "react";
import { Helmet } from "react-helmet";
export default function SEO({ title, description }) {
  return (
    <Helmet>
      <title>{title ? `${title} | BANT Confirm` : "BANT Confirm Marketplace"}</title>
      <meta name="description" content={description || "BANT Confirm – The trusted business enquiry marketplace."} />
      <meta name="keywords" content="BANT Confirm, Marketplace, Leads, Vendors, Rewards" />
      <meta property="og:title" content={title || "BANT Confirm Marketplace"} />
      <meta property="og:description" content={description || "BANT Confirm – The trusted business enquiry marketplace."} />
      <meta property="og:image" content="/logo.png" />
    </Helmet>
  );
}