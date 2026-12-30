import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import type {
  CompositeScreenProps,
  NavigatorScreenParams,
} from '@react-navigation/native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { Category } from '@/types/recipe';

export type AuthStackParamList = {
  Welcome: undefined;
  SignIn: undefined;
  SignUp: undefined;
};

export type DiscoverStackParamList = {
  Discover: undefined;
  Category: { category: Category };
  RecipeDetail: { recipeId: string };
};

export type MyRecipesStackParamList = {
  MyRecipes: undefined;
  /** Sans `recipeId`, le formulaire crée une nouvelle recette. */
  RecipeForm: { recipeId?: string } | undefined;
  RecipeDetail: { recipeId: string };
};

export type JournalStackParamList = {
  Journal: undefined;
  /** `recipeId` est rempli après le scan d'un QR code. */
  NewEntry: { recipeId?: string } | undefined;
  EntryDetail: { entryId: string };
};

export type AppTabsParamList = {
  DiscoverTab: NavigatorScreenParams<DiscoverStackParamList> | undefined;
  MyRecipesTab: NavigatorScreenParams<MyRecipesStackParamList> | undefined;
  ShoppingTab: undefined;
  JournalTab: NavigatorScreenParams<JournalStackParamList> | undefined;
};

export type RootStackParamList = {
  Auth: NavigatorScreenParams<AuthStackParamList> | undefined;
  App: NavigatorScreenParams<AppTabsParamList> | undefined;
  Profile: undefined;
  QrScanner: undefined;
};

export type RootScreenProps<Name extends keyof RootStackParamList> =
  NativeStackScreenProps<RootStackParamList, Name>;

export type AuthScreenProps<Name extends keyof AuthStackParamList> =
  NativeStackScreenProps<AuthStackParamList, Name>;

export type TabScreenProps<Name extends keyof AppTabsParamList> =
  CompositeScreenProps<
    BottomTabScreenProps<AppTabsParamList, Name>,
    NativeStackScreenProps<RootStackParamList>
  >;

export type DiscoverScreenProps<Name extends keyof DiscoverStackParamList> =
  CompositeScreenProps<
    NativeStackScreenProps<DiscoverStackParamList, Name>,
    TabScreenProps<'DiscoverTab'>
  >;

export type MyRecipesScreenProps<Name extends keyof MyRecipesStackParamList> =
  CompositeScreenProps<
    NativeStackScreenProps<MyRecipesStackParamList, Name>,
    TabScreenProps<'MyRecipesTab'>
  >;

export type JournalScreenProps<Name extends keyof JournalStackParamList> =
  CompositeScreenProps<
    NativeStackScreenProps<JournalStackParamList, Name>,
    TabScreenProps<'JournalTab'>
  >;

/** Écran partagé par les onglets Découvrir et Mes recettes. */
export type RecipeDetailScreenProps = CompositeScreenProps<
  NativeStackScreenProps<
    Pick<DiscoverStackParamList, 'RecipeDetail'>,
    'RecipeDetail'
  >,
  TabScreenProps<keyof AppTabsParamList>
>;
