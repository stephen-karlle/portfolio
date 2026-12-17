export type Screen = {
  image: string;
  caption: string;
};

export type ScreenGroup = {
  name: string;
  screens: Screen[];
};
