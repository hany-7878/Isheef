
export type UserRole = "admin" | "service_provider";

export type DemoSession = {
  id: string;
  name: string;
  email: string;
  role: UserRole;
};

const USERS = [
  {
    id: "admin-001",
    name: "ISHEEF Administrator",
    email: "admin@isheef.org",
    password: "Admin123!",
    role: "admin" as const,
  },
  {
    id: "provider-001",
    name: "Service Provider",
    email: "provider@isheef.org",
    password: "Provider123!",
    role: "service_provider" as const,
  },
];

const KEY = "isheef_demo_session";

export function authenticateDemoUser(
  email: string,
  password: string
): DemoSession | null {
  const user = USERS.find(
    (u) =>
      u.email.toLowerCase() === email.trim().toLowerCase() &&
      u.password === password
  );

  if (!user) return null;

  const session: DemoSession = {
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
  };

  sessionStorage.setItem(KEY, JSON.stringify(session));

  return session;
}

export function getDemoSession(): DemoSession | null {
  try {
    const value = sessionStorage.getItem(KEY);
    if (!value) return null;

    const session = JSON.parse(value) as DemoSession;

    if (
      !session.id ||
      !session.email ||
      !["admin", "service_provider"].includes(session.role)
    ) {
      return null;
    }

    return session;
  } catch {
    return null;
  }
}

export function logoutDemoUser() {
  sessionStorage.removeItem(KEY);
}

export function getDashboardPath(role: UserRole) {
  return role === "admin"
    ? "/admin"
    : "/service-provider/dashboard";
}
