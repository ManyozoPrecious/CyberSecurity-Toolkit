// Single source of truth for what tools exist in the app.
// Both the Sidebar and the home grid read from this same list, so
// adding a new tool means adding one object here (plus its component
// in /tools and its entry in App.jsx's toolComponents map).

export const tools = [
  {
    id: "password",
    name: "Password Strength",
    description: "Analyze password strength against common security rules.",
    icon: "🛡️", // protection / defense
  },
  {
    id: "hash",
    name: "Hash Generator",
    description: "Generate SHA-1/256/384/512 digests from text.",
    icon: "🧬", // a unique digital "fingerprint" of the input
  },
  {
    id: "base64",
    name: "Base64",
    description: "Encode and decode Base64 strings.",
    icon: "🔤", // text/encoding transformation
  },
  {
    id: "jwt",
    name: "JWT Decoder",
    description: "Decode a JWT's header and payload.",
    icon: "🪪", // a token is essentially an identity card
  },
  {
    id: "json",
    name: "JSON Formatter",
    description: "Validate and pretty-print raw JSON.",
    icon: "{}", // literally what JSON looks like
  },
  {
    id: "subnet",
    name: "IP / Subnet",
    description: "Calculate network, broadcast, and host range for a CIDR block.",
    icon: "🌐", // networking
  },
];
