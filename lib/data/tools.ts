export interface Tool {
  id: string;
  title: string;
  tag: string;
  description: string;
  stack: string[];
  href: string;
}

export const tools: Tool[] = [
  {
    id: "01",
    title: "Mail Defender",
    tag: "Blue Team Tool",
    description:
      "Developed an AI-powered phishing email analysis tool that inspects email headers, URLs, and sender authenticity to identify potential phishing attempts. It detects spoofed domains, analyzes suspicious indicators, evaluates email risk, and generates detailed incident reports. The project simulates real-world SOC analyst workflows for efficient threat investigation and response.",
    stack: ["Python", "FastAPI", "React", "Generative AI"],
    href: "https://github.com/xbtye/Mail-Defender",
  },
  {
    id: "02",
    title: "Steganography",
    tag: "Security Tool",
    description:
      "Built an Image Steganography application that securely hides secret messages inside images without affecting their visible appearance. The project uses encryption and extraction techniques to ensure confidential communication while demonstrating practical information security concepts.",
    stack: ["HTML5", "CSS3", "JavaScript"],
    href: "https://github.com/xbtye/Stagenography",
  },

  {
    id: "03",
    title: "Base64Tool",
    tag: "Encoding & Decoding CLI",
    description:
      "A Python CLI for encoding and decoding Base64, Base64URL, Base32, hexadecimal, and URL formats. It also detects formats automatically and recursively inspects nested encoded layers for security analysis.",
    stack: ["Python 3.14+", "CLI", "Base64", "Base64URL", "Base32", "Hex", "URL"],
    href: "https://github.com/xbtye/base64-tool",
  },
];

export const githubProfileUrl = "https://github.com/xbtye";
