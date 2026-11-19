import type { SiteContentInput } from "@/lib/schemas/site-content.schema";

export const defaultSiteContent: SiteContentInput = {
  "research": {
    "title": "Core Research Areas",
    "caption": "",
    "cards": [
      {
        "id": "area-1",
        "icon": "Zap",
        "title": "Transmission & Distribution",
        "caption": "We specialize in high-voltage grid stability and the development of intelligent distribution systems using wide-bandgap solid-state transformers for enhanced resilience and efficiency."
      },
      {
        "id": "area-2",
        "icon": "SlidersVertical",
        "title": "Automation & Control",
        "caption": "Implementing advanced predictive control algorithms and AI-driven monitoring to manage microgrid architectures and real-time power flow optimization across heterogeneous networks."
      },
      {
        "id": "area-3",
        "icon": "SolarPanel",
        "title": "Renewable Integration",
        "caption": "Designing high-efficiency multi-port power converters that allow seamless integration of solar PV, wind turbines, and energy storage systems into the existing legacy grid framework."
      },
      {
        "id": "area-4",
        "icon": "BatteryCharging",
        "title": "Energy Storage",
        "caption": "Researching next-gen battery management systems (BMS) and hybrid energy storage solutions including supercapacitors to provide high-density peak shaving and grid frequency regulation."
      },
      {
        "id": "area-5",
        "icon": "EvCharger",
        "title": "EV Powertrains",
        "caption": "Development of ultra-compact, liquid- cooled motor drives and fast-charging infrastructure featuring dynamic wireless power transfer technologies for the future of mobility."
      },
      {
        "id": "area-6",
        "icon": "Cpu",
        "title": "Wide Bandgap Devices",
        "caption": "Characterizing Silicon Carbide (SiC) and Gallium Nitride (GaN) power modules to push the limits of switching frequencies and thermal management in extreme-environment power electronics."
      }
    ]
  },
  "who": {
    "title": "Who Are We",
    "content": "We are engineers, researchers, and dreamers united by the ocean. Driving innovation in electrical energy conversion through rigorous engineering and visionary research.",
    "imageUrl": "",
    "imageAlt": "Energy Conversion Laboratory"
  },
  "team": {
    "title": "About Energy Conversion Team",
    "content": "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.",
    "imageUrl": "/about.jpg",
    "imageAlt": "Energy Conversion Team"
  }
};
