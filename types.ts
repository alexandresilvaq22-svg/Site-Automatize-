
export interface NavLink {
  href: string;
  label: string;
}

export interface Service {
  title: string;
  description: string;
  icon: string; // Corresponds to the key in the icons map
}

export interface Benefit {
  title: string;
  description: string;
  icon: string; // Corresponds to the key in the icons map
}

export interface TeamMember {
  name: string;
  role: string;
  image: string;
}
