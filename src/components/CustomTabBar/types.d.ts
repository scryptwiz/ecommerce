export type Route = { key: string; name: string };

export type CustomTabBarProps = {
  state: { index: number; routes: Route[] };
  descriptors: Record<string, { options: Record<string, any> }>;
  navigation: {
    navigate: (name: string) => void;
    emit: (e: any) => any;
  };
};

export type TabItemProps = {
  route: Route;
  index: number;
  state: CustomTabBarProps["state"];
  descriptors: CustomTabBarProps["descriptors"];
  navigation: CustomTabBarProps["navigation"];
};
