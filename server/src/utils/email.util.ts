export const isCompanyEmail = (email: string): boolean => {
  const personalDomains = [
    "gmail.com",
    "yahoo.com",
    "hotmail.com",
    "outlook.com",
    "aol.com",
    "protonmail.com",
    "icloud.com",
    "zoho.com",
  ];

  const domain = email.split("@")[1]?.toLowerCase();
  return !!domain && !personalDomains.includes(domain);
};
