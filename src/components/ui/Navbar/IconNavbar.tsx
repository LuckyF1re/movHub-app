import MovieIcon from '@mui/icons-material/Movie';

import { iconComponents } from '../../../constants.ts';

type IconNavbarType = {
  iconName: keyof typeof iconComponents;
};

export const IconNavbar = ({ iconName }: IconNavbarType) => {
  const IconComponent = iconComponents[iconName];

  if (!IconComponent) {
    console.warn(`Icon "${iconName}" not found`);
    return <MovieIcon />;
  }

  return <IconComponent />;
};
