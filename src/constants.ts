import {
  AutoAwesome,
  Bloodtype,
  FamilyRestroom,
  Fort,
  LiveTv,
  LocalMovies,
  MenuBook,
  MoodBad,
  Pool,
  Reorder,
  StarPurple500,
  VolunteerActivism,
} from '@mui/icons-material';

type TopListsType = {
  title: string;
  icon:
    | 'AutoAwesome'
    | 'StarPurple500'
    | 'Bloodtype'
    | 'MenuBook'
    | 'FamilyRestroom'
    | 'VolunteerActivism'
    | 'MoodBad'
    | 'Pool'
    | 'LocalMovies'
    | 'Reorder'
    | 'Fort'
    | 'LiveTv';
  url: string;
  value:
    | 'TOP_POPULAR_ALL'
    | 'TOP_POPULAR_MOVIES'
    | 'TOP_250_TV_SHOWS'
    | 'TOP_250_MOVIES'
    | 'VAMPIRE_THEME'
    | 'COMICS_THEME'
    | 'CLOSES_RELEASES'
    | 'FAMILY'
    | 'OSKAR_WINNERS_2021'
    | 'LOVE_THEME'
    | 'ZOMBIE_THEME'
    | 'CATASTROPHE_THEME'
    | 'KIDS_ANIMATION_THEME'
    | 'POPULAR_SERIES';
};

type MovieListType = {
  title: string;
  icon:
    | 'LocalMovies'
    | 'Reorder'
    | 'Fort'
    | 'AutoAwesome'
    | 'Bloodtype'
    | 'FamilyRestroom'
    | 'LiveTv'
    | 'MenuBook'
    | 'MoodBad'
    | 'Pool'
    | 'StarPurple500'
    | 'VolunteerActivism';
  url: string;
  value: string;
};

export const iconComponents = {
  AutoAwesome,
  Bloodtype,
  FamilyRestroom,
  Fort,
  LiveTv,
  LocalMovies,
  MenuBook,
  MoodBad,
  Pool,
  Reorder,
  StarPurple500,
  VolunteerActivism,
};

export let TOP_LISTS: TopListsType[];
TOP_LISTS = [
  {
    title: 'ТОП 100 фильмов',
    icon: 'AutoAwesome',
    url: '/popular',
    value: 'TOP_POPULAR_MOVIES',
  },
  {
    title: 'ТОП 250 лучших фильмов',
    icon: 'StarPurple500',
    url: '/best',
    value: 'TOP_250_MOVIES',
  },
  {
    title: 'Вампиры',
    icon: 'Bloodtype',
    url: '/vampire',
    value: 'VAMPIRE_THEME',
  },
  {
    title: 'Комиксы',
    icon: 'MenuBook',
    url: '/comics',
    value: 'COMICS_THEME',
  },
  {
    title: 'Семейные',
    icon: 'FamilyRestroom',
    url: '/family',
    value: 'FAMILY',
  },
  {
    title: 'Романтика',
    icon: 'VolunteerActivism',
    url: '/romantic',
    value: 'LOVE_THEME',
  },
  {
    title: 'Зомби',
    icon: 'MoodBad',
    url: '/zombie',
    value: 'ZOMBIE_THEME',
  },
  {
    title: 'Катастрофы',
    icon: 'Pool',
    url: '/catastrophe',
    value: 'CATASTROPHE_THEME',
  },
  {
    title: 'Популярные сериалы',
    icon: 'LiveTv',
    url: '/popular-serials',
    value: 'POPULAR_SERIES',
  },
];

export const MOVIE_LISTS: MovieListType[] = [
  {
    title: 'Фильмы',
    icon: 'LocalMovies',
    url: '/films',
    value: 'FILM',
  },
  {
    title: 'Сериалы',
    icon: 'Reorder',
    url: '/serials',
    value: 'TV_SERIES',
  },
  {
    title: 'Мультфильмы',
    icon: 'Fort',
    url: '/cartoons',
    value: 'FILM',
  },
];
