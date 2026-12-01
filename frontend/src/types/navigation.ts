export type Screen =
  | "login"
  | "client"
  | "reserve"
  | "confirmation"
  | "my-reservations"
  | "admin"
  | "daily"
  | "tables";

export type Role = "client" | "admin";

export type NavigationItem = {
  screen: Screen;
  label: string;
  role: Role;
};
