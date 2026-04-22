const CSBPM_DEFAULT_CONTENT = {
  site: {
    title: "CSBPM Connected Health Portfolio",
    subtitle: "A calmer, multi-page presentation for the smart blood pressure monitoring project.",
    theme: "serene",
    comfort: 74,
    contactEmail: "team@csbpm-health.com",
  },
  team: [
    {
      id: "mohamed-abdel-tawab",
      name: "Mohamed Ahmed Abd El-Tawab",
      initials: "MA",
      role: "Embedded Systems",
      summary:
        "Supports the embedded side of the CSBPM project, helping coordinate device behavior, firmware flow, and the practical implementation of the health-monitoring prototype.",
      tags: ["ESP32 workflow", "Embedded logic", "System integration"],
      socials: {
        facebook: "",
        instagram: "",
        linkedin: "",
        website: "",
        email: "",
      },
      image: "",
    },
    {
      id: "alhassan-hesham-ahmed",
      name: "Alhassan Hesham Ahmed",
      initials: "AH",
      role: "Signal Processing",
      summary:
        "Contributes to the measurement and signal side of the project, helping organize how biomedical readings are interpreted and presented clearly.",
      tags: ["Signal quality", "Data review", "Measurement clarity"],
      socials: {
        facebook: "",
        instagram: "",
        linkedin: "",
        website: "",
        email: "",
      },
      image: "",
    },
    {
      id: "abdullah-ahmed-saeid",
      name: "Abdullah Ahmed Saeid",
      initials: "AS",
      role: "Device Control",
      summary:
        "Supports the control logic of the prototype, linking sensors, measurement states, and overall device behavior into a stable experience.",
      tags: ["State control", "Measurement flow", "Prototype behavior"],
      socials: {
        facebook: "",
        instagram: "",
        linkedin: "",
        website: "",
        email: "",
      },
      image: "",
    },
    {
      id: "mohamed-ahmed-kamal",
      name: "Mohamed Ahmed Kamal",
      initials: "MK",
      role: "Firmware Logic",
      summary:
        "Works on the firmware and logic structure of the device, helping shape reliable execution across sensing, communication, and response handling.",
      tags: ["Firmware", "Logic design", "Reliable flow"],
      socials: {
        facebook: "",
        instagram: "",
        linkedin: "",
        website: "",
        email: "",
      },
      image: "",
    },
    {
      id: "mohamed-sherif-abbass",
      name: "Mohamed Sherif Abbass",
      initials: "MS",
      role: "Cloud Connectivity",
      summary:
        "Supports the connected-care aspect of the project through cloud communication, remote data flow, and telemetry thinking.",
      tags: ["MQTT", "Telemetry", "Remote visibility"],
      socials: {
        facebook: "",
        instagram: "",
        linkedin: "",
        website: "",
        email: "",
      },
      image: "",
    },
    {
      id: "mostafa-sayed-ragaei",
      name: "Mostafa Sayed Ragaei",
      initials: "MR",
      role: "Testing and Validation",
      summary:
        "Helps improve the prototype through validation, practical review, and quality-focused testing of the measurement workflow.",
      tags: ["Testing", "Validation", "Quality review"],
      socials: {
        facebook: "",
        instagram: "",
        linkedin: "",
        website: "",
        email: "",
      },
      image: "",
    },
    {
      id: "mina-sabry-fahmy",
      name: "Mina Sabry Fahmy",
      initials: "MF",
      role: "Biomedical Integration",
      summary:
        "Supports the biomedical understanding of the system by connecting measurements and device behavior to patient-centered health use cases.",
      tags: ["Biomedical context", "Sensor integration", "Health framing"],
      socials: {
        facebook: "",
        instagram: "",
        linkedin: "",
        website: "",
        email: "",
      },
      image: "",
    },
    {
      id: "abrar-khalid-hussein",
      name: "Abrar Khalid Hussein",
      initials: "AK",
      role: "Interface Design",
      summary:
        "Contributes to the design presentation of the project by supporting layout clarity, interface quality, and communication of the product story.",
      tags: ["UI direction", "Presentation", "Visual structure"],
      socials: {
        facebook: "",
        instagram: "",
        linkedin: "",
        website: "",
        email: "",
      },
      image: "",
    },
    {
      id: "basmala-mohamed-abdo",
      name: "Basmala Mohamed Abdo",
      initials: "BA",
      role: "Presentation and Research",
      summary:
        "Supports the communication side of the project through research framing, presentation quality, and portfolio readiness.",
      tags: ["Research", "Documentation", "Project story"],
      socials: {
        facebook: "",
        instagram: "",
        linkedin: "",
        website: "",
        email: "",
      },
      image: "",
    },
  ],
  supervisors: [
    {
      id: "prof-gamal-el-sheikh",
      name: "Prof. Gamal El-Sheikh",
      initials: "GS",
      role: "Lead Supervisor",
      summary:
        "Provides senior academic leadership for the project and helps guide technical direction, review quality, and final presentation standards.",
      tags: ["Academic leadership", "Technical review", "Project supervision"],
      socials: {
        facebook: "",
        instagram: "",
        linkedin: "",
        website: "",
        email: "",
      },
      image: "",
    },
    {
      id: "ass-lecturer-asmaa-rady",
      name: "Ass. Lecturer Asmaa Rady",
      initials: "AR",
      role: "Co-Supervisor",
      summary:
        "Supports the team through close academic follow-up and helps refine the project structure, communication, and applied direction.",
      tags: ["Team support", "Academic follow-up", "Presentation quality"],
      socials: {
        facebook: "",
        instagram: "",
        linkedin: "",
        website: "",
        email: "",
      },
      image: "",
    },
  ],
};

window.CSBPMStore = (() => {
  const STORAGE_KEY = "csbpm_v2_secure_store";
  const STORAGE_SALT = "csbpm-v2-static-salt";
  const AUTH_HASH =
    "be21bd1c5f647a55fbbabf6fece7c053bcd37fd61bae095c6a52336f63898c46";
  const SECRET = "2026";

  const clone = (value) => JSON.parse(JSON.stringify(value));

  const arrayBufferToBase64 = (buffer) => {
    const bytes = new Uint8Array(buffer);
    let binary = "";
    bytes.forEach((b) => {
      binary += String.fromCharCode(b);
    });
    return btoa(binary);
  };

  const base64ToArrayBuffer = (value) => {
    const binary = atob(value);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i += 1) {
      bytes[i] = binary.charCodeAt(i);
    }
    return bytes.buffer;
  };

  const digest = async (text) => {
    const encoded = new TextEncoder().encode(text);
    const hash = await crypto.subtle.digest("SHA-256", encoded);
    return [...new Uint8Array(hash)].map((b) => b.toString(16).padStart(2, "0")).join("");
  };

  const deriveKey = async (password) => {
    const passwordKey = await crypto.subtle.importKey(
      "raw",
      new TextEncoder().encode(password),
      { name: "PBKDF2" },
      false,
      ["deriveKey"]
    );

    return crypto.subtle.deriveKey(
      {
        name: "PBKDF2",
        salt: new TextEncoder().encode(STORAGE_SALT),
        iterations: 100000,
        hash: "SHA-256",
      },
      passwordKey,
      { name: "AES-GCM", length: 256 },
      false,
      ["encrypt", "decrypt"]
    );
  };

  const encryptData = async (data, password = SECRET) => {
    const iv = crypto.getRandomValues(new Uint8Array(12));
    const key = await deriveKey(password);
    const encoded = new TextEncoder().encode(JSON.stringify(data));
    const cipher = await crypto.subtle.encrypt({ name: "AES-GCM", iv }, key, encoded);

    return JSON.stringify({
      iv: arrayBufferToBase64(iv),
      data: arrayBufferToBase64(cipher),
    });
  };

  const decryptData = async (payload, password = SECRET) => {
    const parsed = JSON.parse(payload);
    const key = await deriveKey(password);
    const decrypted = await crypto.subtle.decrypt(
      { name: "AES-GCM", iv: new Uint8Array(base64ToArrayBuffer(parsed.iv)) },
      key,
      base64ToArrayBuffer(parsed.data)
    );
    return JSON.parse(new TextDecoder().decode(decrypted));
  };

  const ensureShape = (data) => {
    const fallback = clone(CSBPM_DEFAULT_CONTENT);
    return {
      site: { ...fallback.site, ...(data.site || {}) },
      team: Array.isArray(data.team) ? data.team : fallback.team,
      supervisors: Array.isArray(data.supervisors) ? data.supervisors : fallback.supervisors,
    };
  };

  const getData = async () => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) {
      return clone(CSBPM_DEFAULT_CONTENT);
    }

    try {
      const decrypted = await decryptData(stored);
      return ensureShape(decrypted);
    } catch (error) {
      console.error("Failed to decrypt stored content, using defaults.", error);
      return clone(CSBPM_DEFAULT_CONTENT);
    }
  };

  const saveData = async (data) => {
    const payload = await encryptData(ensureShape(data));
    localStorage.setItem(STORAGE_KEY, payload);
  };

  const verifyCredentials = async (username, password) => {
    const hashed = await digest(`${username}:${password}`);
    return hashed === AUTH_HASH;
  };

  return {
    defaultContent: clone(CSBPM_DEFAULT_CONTENT),
    getData,
    saveData,
    verifyCredentials,
  };
})();
