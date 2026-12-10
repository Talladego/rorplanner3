import { TypedDocumentNode as DocumentNode } from '@graphql-typed-document-node/core';
export type Maybe<T> = T | null;
export type InputMaybe<T> = Maybe<T>;
export type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
export type MakeOptional<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]?: Maybe<T[SubKey]> };
export type MakeMaybe<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]: Maybe<T[SubKey]> };
export type MakeEmpty<T extends { [key: string]: unknown }, K extends keyof T> = { [_ in K]?: never };
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
/** All built-in and custom scalars, mapped to their actual values */
export type Scalars = {
  ID: { input: string; output: string; }
  String: { input: string; output: string; }
  Boolean: { input: boolean; output: boolean; }
  Int: { input: number; output: number; }
  Float: { input: number; output: number; }
  /** The `Byte` scalar type represents a signed 8-bit integer. */
  Byte: { input: any; output: any; }
  /** The `DateTime` scalar type represents a date and time with time zone offset information. */
  DateTime: { input: any; output: any; }
  /** The `Duration` scalar type represents a duration of time. */
  Duration: { input: any; output: any; }
  /** The `Long` scalar type represents a signed 64-bit integer. */
  Long: { input: any; output: any; }
  /** The `Short` scalar type represents a signed 16-bit integer. */
  Short: { input: any; output: any; }
  /** The `URL` scalar type represents a Uniform Resource Locator (URL) as defined by RFC 3986. */
  URL: { input: any; output: any; }
  /** The `UnsignedByte` scalar type represents an unsigned 8-bit integer. */
  UnsignedByte: { input: any; output: any; }
  /** The `UnsignedInt` scalar type represents an unsigned 32-bit integer. */
  UnsignedInt: { input: any; output: any; }
  /** The `UnsignedLong` scalar type represents an unsigned 64-bit integer. */
  UnsignedLong: { input: any; output: any; }
  /** The `UnsignedShort` scalar type represents an unsigned 16-bit integer. */
  UnsignedShort: { input: any; output: any; }
};

export type Ability = SearchContent & {
  readonly __typename?: 'Ability';
  /** @deprecated Use 'info' field instead. */
  readonly abilityType: AbilityType;
  /** @deprecated Use 'info' field instead. */
  readonly actionPointCost: Scalars['UnsignedByte']['output'];
  /** @deprecated Use 'info' field instead. */
  readonly castTime: Scalars['UnsignedInt']['output'];
  /** @deprecated Use 'info' field instead. */
  readonly cooldown: Scalars['UnsignedInt']['output'];
  readonly description?: Maybe<Scalars['String']['output']>;
  /** @deprecated Use 'info' field instead. */
  readonly iconUrl: Scalars['String']['output'];
  readonly id: Scalars['ID']['output'];
  readonly info: AbilityInfo;
  /** @deprecated Use 'info' field instead. */
  readonly labels: ReadonlyArray<Maybe<Scalars['String']['output']>>;
  /** @deprecated Use 'info' field instead. */
  readonly minLevel: Scalars['UnsignedByte']['output'];
  /** @deprecated Use 'info' field instead. */
  readonly minRange: Scalars['UnsignedShort']['output'];
  /** @deprecated Use 'info' field instead. */
  readonly moraleCost: Scalars['UnsignedShort']['output'];
  /** @deprecated Use 'info' field instead. */
  readonly moraleLevel: Scalars['UnsignedByte']['output'];
  readonly name?: Maybe<Scalars['String']['output']>;
  /** @deprecated Use 'info' field instead. */
  readonly range: Scalars['UnsignedShort']['output'];
  /** @deprecated Use 'info' field instead. */
  readonly specialization: Scalars['UnsignedByte']['output'];
};

export type AbilityInfo = SearchContent & {
  readonly __typename?: 'AbilityInfo';
  readonly abilityType: AbilityType;
  readonly actionPointCost: Scalars['UnsignedByte']['output'];
  readonly castTime: Scalars['UnsignedInt']['output'];
  readonly cooldown: Scalars['UnsignedInt']['output'];
  readonly description?: Maybe<Scalars['String']['output']>;
  readonly iconUrl: Scalars['String']['output'];
  readonly id: Scalars['ID']['output'];
  readonly labels: ReadonlyArray<Maybe<Scalars['String']['output']>>;
  readonly minLevel: Scalars['UnsignedByte']['output'];
  readonly minRange: Scalars['UnsignedShort']['output'];
  readonly moraleCost: Scalars['UnsignedShort']['output'];
  readonly moraleLevel: Scalars['UnsignedByte']['output'];
  readonly name?: Maybe<Scalars['String']['output']>;
  readonly range: Scalars['UnsignedShort']['output'];
  /** Mastery path */
  readonly specialization: Scalars['UnsignedByte']['output'];
};


export type AbilityInfoDescriptionArgs = {
  stats: CharacterStatsInput;
};

/** Ability information */
export type AbilityKillDamage = {
  readonly __typename?: 'AbilityKillDamage';
  /** Ability information, if null it was auto attack damage */
  readonly ability?: Maybe<AbilityInfo>;
  /** Total damage dealt by this ability */
  readonly damageAmount: Scalars['UnsignedInt']['output'];
};

export type AbilityType =
  /** Regular abilities */
  | 'DEFAULT'
  /** Unused */
  | 'FIRST'
  /** Granted abilities */
  | 'GRANTED'
  | 'GUILD'
  /** Morale abilities */
  | 'MORALE'
  /** Passive buffs */
  | 'PASSIVE'
  /** Pet abilities */
  | 'PET'
  /** Tactics */
  | 'TACTIC'
  | 'TAUNT_GUARD';

export type ActiveCharactersPoint = {
  readonly __typename?: 'ActiveCharactersPoint';
  /** Number of active Destruction characters */
  readonly destruction: Scalars['Int']['output'];
  /** Start of the hour (UTC) */
  readonly hour: Scalars['DateTime']['output'];
  /** Number of active Order characters */
  readonly order: Scalars['Int']['output'];
  /** Number of active characters */
  readonly total: Scalars['Int']['output'];
};

/** Player Archetypes */
export type Archetype =
  | 'HEALER'
  | 'MELEE_DPS'
  | 'RANGED_DPS'
  | 'TANK';

/** Holds information about one attacker in a kill */
export type Attacker = {
  readonly __typename?: 'Attacker';
  /** Character information */
  readonly character: Character;
  /** Amount of the total damage done by this attacker */
  readonly damagePercent: Scalars['UnsignedByte']['output'];
  /** Guild at the time of the kill */
  readonly guild?: Maybe<Guild>;
  /** Level at the time of the kill */
  readonly level: Scalars['UnsignedByte']['output'];
  /** Renown rank at the time of the kill */
  readonly renownRank: Scalars['UnsignedByte']['output'];
};

export type BattlefieldObjective = Location & SearchContent & {
  readonly __typename?: 'BattlefieldObjective';
  /** The unique identifier of the battlefield objective. */
  readonly id: Scalars['ID']['output'];
  readonly name: Scalars['String']['output'];
  readonly position: Position;
};

/** A battlefield objective's pin on a zone's map */
export type BattlefieldObjectiveMapPoint = Location & MapPoint & {
  readonly __typename?: 'BattlefieldObjectiveMapPoint';
  /** If false, the pin stays where it falls on a round map, cut to the circle, instead of being moved to its edge */
  readonly allowGutter: Scalars['Boolean']['output'];
  /** Icon set of an objective's or keep's states */
  readonly iconSet?: Maybe<Scalars['UnsignedByte']['output']>;
  /** Unique identifier of the map point */
  readonly id: Scalars['ID']['output'];
  /** Place of the point in its zone's mappoints.xml; the client numbers the pins in this order */
  readonly index: Scalars['UnsignedShort']['output'];
  /** Live event the pin shows during only; null is always */
  readonly liveEvent?: Maybe<LiveEvent>;
  /** Icon (mapicons.xml); null is the pin type's default (mappointdefaults.csv) */
  readonly mapIcon?: Maybe<Scalars['UnsignedShort']['output']>;
  /** Internal name of the point */
  readonly name: Scalars['String']['output'];
  /** The battlefield objective */
  readonly objective?: Maybe<BattlefieldObjective>;
  /** Where the point is; its zone is not always the zone whose map lists it */
  readonly position: Position;
};

/** A bomb target's pin on a zone's map */
export type BombTargetMapPoint = Location & MapPoint & {
  readonly __typename?: 'BombTargetMapPoint';
  /** If false, the pin stays where it falls on a round map, cut to the circle, instead of being moved to its edge */
  readonly allowGutter: Scalars['Boolean']['output'];
  /** Icon set of an objective's or keep's states */
  readonly iconSet?: Maybe<Scalars['UnsignedByte']['output']>;
  /** Unique identifier of the map point */
  readonly id: Scalars['ID']['output'];
  /** Place of the point in its zone's mappoints.xml; the client numbers the pins in this order */
  readonly index: Scalars['UnsignedShort']['output'];
  /** Live event the pin shows during only; null is always */
  readonly liveEvent?: Maybe<LiveEvent>;
  /** Icon (mapicons.xml); null is the pin type's default (mappointdefaults.csv) */
  readonly mapIcon?: Maybe<Scalars['UnsignedShort']['output']>;
  /** Internal name of the point */
  readonly name: Scalars['String']['output'];
  /** Number of the point in its zone (its id in mappoints.xml) */
  readonly number: Scalars['UnsignedShort']['output'];
  /** Where the point is; its zone is not always the zone whose map lists it */
  readonly position: Position;
  /** Realm of the bomb target; NEUTRAL is both */
  readonly realm?: Maybe<Realm>;
};

export type BooleanOperationFilterInput = {
  readonly eq?: InputMaybe<Scalars['Boolean']['input']>;
  readonly neq?: InputMaybe<Scalars['Boolean']['input']>;
};

/** Player Careers */
export type Career =
  /** Archmage */
  | 'ARCHMAGE'
  /** Black Guard */
  | 'BLACK_GUARD'
  /** Black Orc */
  | 'BLACK_ORC'
  /** Bright Wizard */
  | 'BRIGHT_WIZARD'
  /** Choppa */
  | 'CHOPPA'
  /** Chosen */
  | 'CHOSEN'
  /** Disciple of Khaine */
  | 'DISCIPLE_OF_KHAINE'
  /** Engineer */
  | 'ENGINEER'
  /** Iron Breaker */
  | 'IRON_BREAKER'
  /** Knight of the Blazing Sun */
  | 'KNIGHT_OF_THE_BLAZING_SUN'
  /** Magus */
  | 'MAGUS'
  /** Marauder */
  | 'MARAUDER'
  /** Rune Priest */
  | 'RUNE_PRIEST'
  /** Shadow Warrior */
  | 'SHADOW_WARRIOR'
  /** Shaman */
  | 'SHAMAN'
  /** Slayer */
  | 'SLAYER'
  /** Sorceress */
  | 'SORCERER'
  /** Squig Herder */
  | 'SQUIG_HERDER'
  /** Sword Master */
  | 'SWORD_MASTER'
  /** Warrior Priest */
  | 'WARRIOR_PRIEST'
  /** White Lion */
  | 'WHITE_LION'
  /** Witch Elf */
  | 'WITCH_ELF'
  /** Witch Hunter */
  | 'WITCH_HUNTER'
  /** Zealot */
  | 'ZEALOT';

export type CareerLineOperationFilterInput = {
  readonly eq?: InputMaybe<Career>;
  readonly in?: InputMaybe<ReadonlyArray<Career>>;
  readonly neq?: InputMaybe<Career>;
  readonly nin?: InputMaybe<ReadonlyArray<Career>>;
};

export type CareerMask =
  | 'ARCHMAGE'
  | 'BLACKGUARD'
  | 'BLACK_ORC'
  | 'BRIGHT_WIZARD'
  | 'CHOPPA'
  | 'CHOSEN'
  | 'DISCIPLE_OF_KHAINE'
  | 'ENGINEER'
  | 'IRONBREAKER'
  | 'KNIGHT'
  | 'MAGUS'
  | 'MARAUDER'
  | 'RUNE_PRIEST'
  | 'SHADOW_WARRIOR'
  | 'SHAMAN'
  | 'SLAYER'
  | 'SORCERER'
  | 'SQUIG_HERDER'
  | 'SWORD_MASTER'
  | 'WARRIOR_PRIEST'
  | 'WHITE_LION'
  | 'WITCH_ELF'
  | 'WITCH_HUNTER'
  | 'ZEALOT';

export type CareerMaskFlagsInput = {
  readonly isArchmage?: InputMaybe<Scalars['Boolean']['input']>;
  readonly isBlackOrc?: InputMaybe<Scalars['Boolean']['input']>;
  readonly isBlackguard?: InputMaybe<Scalars['Boolean']['input']>;
  readonly isBrightWizard?: InputMaybe<Scalars['Boolean']['input']>;
  readonly isChoppa?: InputMaybe<Scalars['Boolean']['input']>;
  readonly isChosen?: InputMaybe<Scalars['Boolean']['input']>;
  readonly isDiscipleOfKhaine?: InputMaybe<Scalars['Boolean']['input']>;
  readonly isEngineer?: InputMaybe<Scalars['Boolean']['input']>;
  readonly isIronbreaker?: InputMaybe<Scalars['Boolean']['input']>;
  readonly isKnight?: InputMaybe<Scalars['Boolean']['input']>;
  readonly isMagus?: InputMaybe<Scalars['Boolean']['input']>;
  readonly isMarauder?: InputMaybe<Scalars['Boolean']['input']>;
  readonly isRunePriest?: InputMaybe<Scalars['Boolean']['input']>;
  readonly isShadowWarrior?: InputMaybe<Scalars['Boolean']['input']>;
  readonly isShaman?: InputMaybe<Scalars['Boolean']['input']>;
  readonly isSlayer?: InputMaybe<Scalars['Boolean']['input']>;
  readonly isSorcerer?: InputMaybe<Scalars['Boolean']['input']>;
  readonly isSquigHerder?: InputMaybe<Scalars['Boolean']['input']>;
  readonly isSwordMaster?: InputMaybe<Scalars['Boolean']['input']>;
  readonly isWarriorPriest?: InputMaybe<Scalars['Boolean']['input']>;
  readonly isWhiteLion?: InputMaybe<Scalars['Boolean']['input']>;
  readonly isWitchElf?: InputMaybe<Scalars['Boolean']['input']>;
  readonly isWitchHunter?: InputMaybe<Scalars['Boolean']['input']>;
  readonly isZealot?: InputMaybe<Scalars['Boolean']['input']>;
};

export type CareerMaskOperationFilterInput = {
  readonly eq?: InputMaybe<CareerMaskFlagsInput>;
  readonly in?: InputMaybe<ReadonlyArray<CareerMaskFlagsInput>>;
  readonly neq?: InputMaybe<CareerMaskFlagsInput>;
  readonly nin?: InputMaybe<ReadonlyArray<CareerMaskFlagsInput>>;
};

export type Chapter = SearchContent & {
  readonly __typename?: 'Chapter';
  readonly id: Scalars['ID']['output'];
  readonly name?: Maybe<Scalars['String']['output']>;
  /** Rewards for reaching the chapter's influence tiers. At each tier the player picks one of the rewards their career can use */
  readonly rewards: ReadonlyArray<ChapterInfluenceReward>;
};


export type ChapterRewardsArgs = {
  career?: InputMaybe<Career>;
};

/** An item offered for reaching a chapter's influence tier; the player takes one of the tier's rewards */
export type ChapterInfluenceReward = {
  readonly __typename?: 'ChapterInfluenceReward';
  /** Number of the item given */
  readonly count: Scalars['UnsignedShort']['output'];
  readonly item: Item;
  readonly realm: Realm;
  /** Influence tier (1, 2 or 3) that offers it */
  readonly tier: Scalars['UnsignedByte']['output'];
};

/** A chapter's pin on a zone's map */
export type ChapterMapPoint = Location & MapPoint & {
  readonly __typename?: 'ChapterMapPoint';
  /** If false, the pin stays where it falls on a round map, cut to the circle, instead of being moved to its edge */
  readonly allowGutter: Scalars['Boolean']['output'];
  /** Chapter number */
  readonly chapterNumber: Scalars['UnsignedByte']['output'];
  /** Icon set of an objective's or keep's states */
  readonly iconSet?: Maybe<Scalars['UnsignedByte']['output']>;
  /** Unique identifier of the map point */
  readonly id: Scalars['ID']['output'];
  /** Place of the point in its zone's mappoints.xml; the client numbers the pins in this order */
  readonly index: Scalars['UnsignedShort']['output'];
  /** Live event the pin shows during only; null is always */
  readonly liveEvent?: Maybe<LiveEvent>;
  /** Icon (mapicons.xml); null is the pin type's default (mappointdefaults.csv) */
  readonly mapIcon?: Maybe<Scalars['UnsignedShort']['output']>;
  /** Internal name of the point */
  readonly name: Scalars['String']['output'];
  /** Number of the point in its zone (its id in mappoints.xml) */
  readonly number: Scalars['UnsignedShort']['output'];
  /** Where the point is; its zone is not always the zone whose map lists it */
  readonly position: Position;
  /** Race of the chapter; also gives its realm */
  readonly race?: Maybe<Faction>;
  /** Highest rank the chapter is for; null is no upper end */
  readonly rankMax?: Maybe<Scalars['UnsignedByte']['output']>;
  /** Lowest rank the chapter is for */
  readonly rankMin: Scalars['UnsignedByte']['output'];
  /** Realm the chapter's ranks are for; NEUTRAL is both */
  readonly realm?: Maybe<Realm>;
  /** Services shown on the tooltip */
  readonly services: ReadonlyArray<HubService>;
};

/** Info about a character */
export type Character = SearchContent & {
  readonly __typename?: 'Character';
  /** Appearance chosen at character creation or the barber (face, hair, colours and racial features), one value each, in the order the client sends them */
  readonly appearanceTraits: ReadonlyArray<Scalars['Int']['output']>;
  /** Career/Class of the character */
  readonly career: Career;
  /** Gender (body type) */
  readonly gender: Gender;
  /** Current Guild membership */
  readonly guildMembership?: Maybe<GuildMember>;
  /** Character Id */
  readonly id: Scalars['ID']['output'];
  /** Items equipped by the character */
  readonly items: ReadonlyArray<CharacterItem>;
  /** Current Level */
  readonly level: Scalars['UnsignedByte']['output'];
  /** Body model chosen at character creation */
  readonly modelId: Scalars['Int']['output'];
  /** First name */
  readonly name: Scalars['String']['output'];
  /** Race */
  readonly race: Race;
  /** Scenario ratings for the character */
  readonly ratings: ReadonlyArray<CharacterRating>;
  /** Current Renown Rank */
  readonly renownRank: Scalars['UnsignedByte']['output'];
  /** Whether the character shows its cloak */
  readonly showCloak: Scalars['Boolean']['output'];
  /** Whether the character's cloak shows its guild's heraldry */
  readonly showCloakHeraldry: Scalars['Boolean']['output'];
  /** Whether the character shows its helm */
  readonly showHelm: Scalars['Boolean']['output'];
};

export type CharacterFilterInput = {
  readonly and?: InputMaybe<ReadonlyArray<CharacterFilterInput>>;
  /** Character career */
  readonly careerLine?: InputMaybe<CareerLineOperationFilterInput>;
  /** Character level */
  readonly level?: InputMaybe<UnsignedByteOperationFilterInput>;
  /** Character name */
  readonly name?: InputMaybe<StringOperationFilterInput>;
  readonly or?: InputMaybe<ReadonlyArray<CharacterFilterInput>>;
  /** Character renown rank */
  readonly renownRank?: InputMaybe<UnsignedByteOperationFilterInput>;
};

export type CharacterItem = {
  readonly __typename?: 'CharacterItem';
  /** Item whose look the equipped item takes instead of its own (its model), as the character is drawn; null when it shows its own */
  readonly alternateAppearance?: Maybe<Item>;
  /** Slot where the item is equipped */
  readonly equipSlot: EquipSlot;
  /** Item info */
  readonly item: Item;
  /** Primary dye applied to the item; null when undyed, so it shows the item's basePrimaryDye */
  readonly primaryDye?: Maybe<Dye>;
  /** Secondary dye applied to the item; null when undyed, so it shows the item's baseSecondaryDye */
  readonly secondaryDye?: Maybe<Dye>;
  readonly talismans: ReadonlyArray<Item>;
  /** Where on the character a trophy is attached, as the client numbers them; null off trophy slots */
  readonly trophyLocation?: Maybe<Scalars['Int']['output']>;
  /** Which attachment point of the trophy location it hangs from; null off trophy slots */
  readonly trophyLocationIndex?: Maybe<Scalars['Int']['output']>;
};

/** Info about a quest objective */
export type CharacterRating = {
  readonly __typename?: 'CharacterRating';
  /** Character information */
  readonly character: Character;
  /** Mu */
  readonly mu: Scalars['Float']['output'];
  readonly rating: Scalars['Float']['output'];
  /** Rating type */
  readonly ratingType: RatingType;
  /** Season ID */
  readonly seasonId: Scalars['ID']['output'];
  /** Sigma */
  readonly sigma: Scalars['Float']['output'];
};

export type CharacterRatingFilterInput = {
  readonly and?: InputMaybe<ReadonlyArray<CharacterRatingFilterInput>>;
  readonly characterId?: InputMaybe<IdOperationFilterInput>;
  readonly mu?: InputMaybe<FloatOperationFilterInput>;
  readonly or?: InputMaybe<ReadonlyArray<CharacterRatingFilterInput>>;
  readonly ratingType?: InputMaybe<RatingTypeOperationFilterInput>;
  readonly seasonId?: InputMaybe<IdOperationFilterInput>;
  readonly sigma?: InputMaybe<FloatOperationFilterInput>;
};

export type CharacterRatingSortInput = {
  readonly mu?: InputMaybe<SortEnumType>;
  readonly sigma?: InputMaybe<SortEnumType>;
};

/** A connection to a list of items. */
export type CharacterRatingsConnection = {
  readonly __typename?: 'CharacterRatingsConnection';
  /** A list of edges. */
  readonly edges?: Maybe<ReadonlyArray<CharacterRatingsEdge>>;
  /** A flattened list of the nodes. */
  readonly nodes?: Maybe<ReadonlyArray<CharacterRating>>;
  /** Information to aid in pagination. */
  readonly pageInfo: PageInfo;
  /** Identifies the total count of items in the connection. */
  readonly totalCount: Scalars['Int']['output'];
};

/** An edge in a connection. */
export type CharacterRatingsEdge = {
  readonly __typename?: 'CharacterRatingsEdge';
  /** A cursor for use in pagination. */
  readonly cursor: Scalars['String']['output'];
  /** The item at the end of the edge. */
  readonly node: CharacterRating;
};

export type CharacterSeasonStatsFilterInput = {
  readonly and?: InputMaybe<ReadonlyArray<CharacterSeasonStatsFilterInput>>;
  readonly or?: InputMaybe<ReadonlyArray<CharacterSeasonStatsFilterInput>>;
};

export type CharacterSortInput = {
  readonly level?: InputMaybe<SortEnumType>;
  readonly name?: InputMaybe<SortEnumType>;
  readonly renownRank?: InputMaybe<SortEnumType>;
};

export type CharacterStatsInput = {
  /** BallisticSkill */
  readonly ballisticSkill: Scalars['Int']['input'];
  /** Intelligence */
  readonly intelligence: Scalars['Int']['input'];
  /** Ability Level */
  readonly level: Scalars['UnsignedByte']['input'];
  /** Main hand weapon DPS */
  readonly mainHand: Scalars['Float']['input'];
  /** Off hand weapon DPS */
  readonly offHand: Scalars['Float']['input'];
  /** Ranged weapon DPS */
  readonly ranged: Scalars['Float']['input'];
  /** Strength */
  readonly strength: Scalars['Int']['input'];
  /** Willpower */
  readonly willpower: Scalars['Int']['input'];
};

/** A connection to a list of items. */
export type CharactersConnection = {
  readonly __typename?: 'CharactersConnection';
  /** A list of edges. */
  readonly edges?: Maybe<ReadonlyArray<CharactersEdge>>;
  /** A flattened list of the nodes. */
  readonly nodes?: Maybe<ReadonlyArray<Character>>;
  /** Information to aid in pagination. */
  readonly pageInfo: PageInfo;
  /** Identifies the total count of items in the connection. */
  readonly totalCount: Scalars['Int']['output'];
};

/** An edge in a connection. */
export type CharactersEdge = {
  readonly __typename?: 'CharactersEdge';
  /** A cursor for use in pagination. */
  readonly cursor: Scalars['String']['output'];
  /** The item at the end of the edge. */
  readonly node: Character;
};

export type CitySiegeEvent = Event & {
  readonly __typename?: 'CitySiegeEvent';
  readonly endTime?: Maybe<Scalars['DateTime']['output']>;
  readonly name: Scalars['String']['output'];
  readonly startTime: Scalars['DateTime']['output'];
};

/** A colour as red, green and blue (0-255) and an intensity */
export type ColorValue = {
  readonly __typename?: 'ColorValue';
  /** Blue, 0-255 */
  readonly blue: Scalars['Int']['output'];
  /** Green, 0-255 */
  readonly green: Scalars['Int']['output'];
  /** Red, green and blue as #rrggbb */
  readonly hex: Scalars['String']['output'];
  /** Intensity, as the client data gives it */
  readonly intensity: Scalars['Int']['output'];
  /** Red, 0-255 */
  readonly red: Scalars['Int']['output'];
};

export type CraftingItemType =
  | 'CONTAINER'
  | 'CONTAINER_DYE'
  | 'CONTAINER_ESSENCE'
  | 'CURIO'
  | 'EXTENDER'
  | 'FIXER'
  | 'FRAGMENT'
  | 'GOLDDUST'
  | 'GOLDWEED'
  | 'GOLD_ESSENCE'
  | 'MAGIC_ESSENCE'
  | 'MAIN_INGREDIENT'
  | 'MULTIPLIER'
  | 'PIGMENT'
  | 'QUICKSILVER'
  | 'STABILIZER'
  | 'STIMULANT'
  | 'TALISMAN_CONTAINER';

export type Creature = SearchContent & {
  readonly __typename?: 'Creature';
  readonly id: Scalars['ID']['output'];
  readonly modelName: Scalars['String']['output'];
  readonly name: Scalars['String']['output'];
  readonly questsFinisher: ReadonlyArray<Quest>;
  readonly questsStarter: ReadonlyArray<Quest>;
  readonly realm?: Maybe<Realm>;
  readonly spawns: ReadonlyArray<CreatureSpawn>;
  readonly title?: Maybe<CreatureTitle>;
  /** Items sold by this creature */
  readonly vendorItems?: Maybe<VendorItemsConnection>;
};


export type CreatureVendorItemsArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
};

export type CreatureFilterInput = {
  readonly and?: InputMaybe<ReadonlyArray<CreatureFilterInput>>;
  /** Name */
  readonly name?: InputMaybe<StringOperationFilterInput>;
  readonly or?: InputMaybe<ReadonlyArray<CreatureFilterInput>>;
  /** Realm */
  readonly realm?: InputMaybe<RealmsOperationFilterInput>;
  /** Title */
  readonly title?: InputMaybe<NullableOfCreatureTitleOperationFilterInput>;
  /** Zones */
  readonly zones?: InputMaybe<ListIdOperationFilterInput>;
};

/** Damage dealt by a creature */
export type CreatureKillDamage = KillDamageSource & {
  readonly __typename?: 'CreatureKillDamage';
  /** By ability */
  readonly abilities: ReadonlyArray<AbilityKillDamage>;
  /** The creature doing the damage */
  readonly attacker?: Maybe<Creature>;
  /** Damage amount */
  readonly damageAmount: Scalars['UnsignedInt']['output'];
};

export type CreatureSortInput = {
  readonly id?: InputMaybe<SortEnumType>;
  readonly name?: InputMaybe<SortEnumType>;
  /** Realm */
  readonly realm?: InputMaybe<SortEnumType>;
  /** Title */
  readonly title?: InputMaybe<SortEnumType>;
  /** Zone */
  readonly zone?: InputMaybe<SortEnumType>;
};

export type CreatureSpawn = {
  readonly __typename?: 'CreatureSpawn';
  readonly creature: Creature;
  readonly id: Scalars['ID']['output'];
  /** Position Info */
  readonly position: Position;
  /** Zone Info */
  readonly zone: Zone;
};

export type CreatureTitle =
  | 'ADVANCED_RENOWN_GEAR_MERCHANT'
  | 'ALCADIZAARS_GUARD'
  | 'ALTAROF_KHAINE_GUARD'
  | 'ANNIHILATOR_ARMOR_QUARTERMASTER'
  | 'APOTHECARY'
  | 'APPRENTICE_CAREER_TRAINER'
  | 'APPRENTICE_RENOWN_TRAINER'
  | 'ARMOR_MERCHANT'
  | 'ARTILLERY_RANGE_GUARD'
  | 'AUCTIONEER'
  | 'BANKER'
  | 'BARBER_SURGEON'
  | 'BARRACKS_GUARD'
  | 'BASIC_RENOWN_GEAR_MERCHANT'
  | 'BEAST_PENS_GUARD'
  | 'BEL_KORHADRIS_GUARD'
  | 'BLACKSMITH'
  | 'BLACK_MARKET_MERCHANT'
  | 'BODYGUARD'
  | 'BRAGGART_ARMOR_QUARTERMASTER'
  | 'BREWERY_GUARD'
  | 'BUTCHER'
  | 'CAMP_MERCHANT'
  | 'CANNON_BATTERY_GUARD'
  | 'CAREER_TRAINER'
  | 'CARNAGE_ARMOR_QUARTERMASTER'
  | 'CHALLENGER_ARMOR_QUARTERMASTER'
  | 'CHILLWIND_GUARD'
  | 'CHOKETHORN_GUARD'
  | 'COMMODITIES_QUARTERMASTER'
  | 'COMPANION_KEEPER'
  | 'CONQUERER_MEDALLION_QUARTERMASTER'
  | 'CONQUEROR_ARMOR_QUARTERMASTER'
  | 'CONQUEROR_EMBLEM_QUARTERMASTER'
  | 'CONQUEROR_SHRINE_GUARD'
  | 'CRAFT_SUPPLY_MERCHANT'
  | 'CRUSADER_QUARTERMASTER'
  | 'CRYPT_GUARD'
  | 'CULTIVATOR'
  | 'DECIMATOR_ARMOR_QUARTERMASTER'
  | 'DEVASTATOR_ARMOR_QUARTERMASTER'
  | 'DOGOF_WAR'
  | 'DOLGRUNDS_GUARD'
  | 'DOMINATOR_ARMOR_QUARTERMASTER'
  | 'DOMINATOR_EMBLEM_QUARTERMASTER'
  | 'DOOMSTRIKER_GUARD'
  | 'DOOR_REPAIR_MERCHANT'
  | 'DUELIST_ARMOR_QUARTERMASTER'
  | 'DUNGEON_WEAPONS_MERCHANT'
  | 'ELITE_RENOWN_GEAR_MERCHANT'
  | 'EVERCHOSEN_GUARD'
  | 'EXPEDITION_QUARTERMASTER'
  | 'FEITENS_GUARD'
  | 'FESTENPLATZ_GUARD'
  | 'FIREGUARD_SPIRE_GUARD'
  | 'FLIGHT_MASTER'
  | 'FORTRESS_GENERAL'
  | 'FORTRESS_LORD'
  | 'FURRIGS_FALL_GUARD'
  | 'GENERAL'
  | 'GOBLIN_ARMORY_GUARD'
  | 'GRAVEYARD_GUARD'
  | 'GREATER_TALISMAN_MERCHANT'
  | 'GREYSTONE_GUARD'
  | 'GROMRIL_JUNCTION_GUARD'
  | 'GROMRIL_KRUK_GUARD'
  | 'GUARD'
  | 'GUILD_REGISTRAR'
  | 'HALLENFURT_GUARD'
  | 'HARDWATER_GUARD'
  | 'HARVEST_SHRINE_GUARD'
  | 'HAVOC_ARMOR_QUARTERMASTER'
  | 'HEADWALL_GUARD'
  | 'HEALER'
  | 'HEALING_RITUALIST'
  | 'HEAVY_MOUNT_VENDOR'
  | 'HEDGE_WIZARD'
  | 'HERALD'
  | 'ICEHEARTH_GUARD'
  | 'INVADER_ARMOR_QUARTERMASTER'
  | 'INVADER_MEDALLION_QUARTERMASTER'
  | 'IRONCLAD_GUARD'
  | 'KARAGAZ_GUARD'
  | 'KARAK_PALIK_GUARD'
  | 'KEEP_FLIGHT_MASTER'
  | 'KEEP_LORD'
  | 'KILL_COLLECTOR'
  | 'KINSHELS_GUARD'
  | 'KURLOV_ARMORY_GUARD'
  | 'LIBRARIAN'
  | 'LIFETAP_RITUALIST'
  | 'LIGHTHOUSE_GUARD'
  | 'LIGHT_MOUNT_VENDOR'
  | 'LIVE_EVENT_MASTER'
  | 'LOBBA_MILL_GUARD'
  | 'LOOKOUT_GUARD'
  | 'LORENDYTH_GUARD'
  | 'LOST_LAGOON_GUARD'
  | 'MADCAP_GUARD'
  | 'MAIDENS_LANDING_GUARD'
  | 'MAJOR_TALISMAN_MERCHANT'
  | 'MARTYRS_SQUARE_GUARD'
  | 'MAYHEM_ARMOR_QUARTERMASTER'
  | 'MERCENARY_ARMOR_QUARTERMASTER'
  | 'MERCHANT'
  | 'MILAITHS_MEMORY_GUARD'
  | 'MONASTERY_GUARD'
  | 'MOUNT_VENDOR'
  | 'MOURNFIRE_GUARD'
  | 'NAME_REGISTRAR'
  | 'NEEDLEOF_ELLYRION_GUARD'
  | 'NIGHTFLAME_GUARD'
  | 'NONE'
  | 'NORDLAND_XI_GUARD'
  | 'NOVELTY_VENDOR'
  | 'OBLITERATOR_ARMOR_QUARTERMASTER'
  | 'OFFICER_COIN_QUARTERMASTER'
  | 'OFFICER_EMBLEM_QUARTERMASTER'
  | 'OFFICER_MEDALLION_QUARTERMASTER'
  | 'OPPRESSOR_ARMOR_QUARTERMASTER'
  | 'OPPRESSOR_EMBLEM_QUARTERMASTER'
  | 'ORTELVON_ZARIS_GUARD'
  | 'OUTPOST_GUARD'
  | 'PELGORATH_GUARD'
  | 'POSTMASTER'
  | 'POTENT_TALISMAN_MERCHANT'
  | 'QUARRY_GUARD'
  | 'QUARTERMASTER'
  | 'RALLY_MASTER'
  | 'RANKED_QUARTERMASTER'
  | 'REALTOR'
  | 'REAVER_STABLES_GUARD'
  | 'RECORDS_KEEPER'
  | 'RECRUIT_COIN_QUARTERMASTER'
  | 'RECRUIT_EMBLEM_QUARTERMASTER'
  | 'RECRUIT_MEDALLION_QUARTERMASTER'
  | 'REIKWATCH_GUARD'
  | 'RELIC_GUARDIAN'
  | 'RENOWN_ARMOR_QUARTERMASTER'
  | 'RENOWN_GEAR_MERCHANT'
  | 'RENOWN_TRAINER'
  | 'RENOWN_WEAPON_QUARTERMASTER'
  | 'ROTTENPIKE_GUARD'
  | 'ROYAL_QUARTERMASTER'
  | 'RUIN_ARMOR_QUARTERMASTER'
  | 'RUNEHAMMER_GUARD'
  | 'SALVAGER'
  | 'SANCTUARY_GUARD'
  | 'SARATHANAN_VALE_GUARD'
  | 'SARI_DAROIR_GUARD'
  | 'SCAVENGER'
  | 'SCHWENDERHALLE_GUARD'
  | 'SCOUT_COIN_QUARTERMASTER'
  | 'SCOUT_EMBLEM_QUARTERMASTER'
  | 'SCOUT_MEDALLION_QUARTERMASTER'
  | 'SENLATHIAN_STAND_GUARD'
  | 'SERGEANT'
  | 'SHADOW_SPIRE_GUARD'
  | 'SHARDOF_GRIEF_GUARD'
  | 'SHRINEOF_TIME_GUARD'
  | 'SIEGE_CAMP2_GUARD'
  | 'SIEGE_CAMP_GUARD'
  | 'SIEGE_QUARTERMASTER'
  | 'SIEGE_WEAPON_MERCHANT'
  | 'SOLDIER_COIN_QUARTERMASTER'
  | 'SOLDIER_EMBLEM_QUARTERMASTER'
  | 'SOLDIER_MEDALLION_QUARTERMASTER'
  | 'SOVEREIGN_ARMOR_QUARTERMASTER'
  | 'SPECIALIZATIONS_TRAINER'
  | 'SPECIALIZED_ARMORSMITH'
  | 'SPECIALTY_MOUNT_WRANGLER'
  | 'SPIREOF_TECLIS_GUARD'
  | 'STABLE_MASTER'
  | 'STANDARD_MERCHANT'
  | 'STONEMINE_GUARD'
  | 'SUNDRIES_QUARTERMASTER'
  | 'SUPERIOR_TALISMAN_MERCHANT'
  | 'TACTICAL_ADVISOR'
  | 'TALISMAN_MERCHANT'
  | 'TAVERN_GUARD'
  | 'THAUGAMOND_GUARD'
  | 'THE_FORCES_OF_DESTRUCTION'
  | 'THE_FORCES_OF_ORDER'
  | 'TOME_ACCESSORY_LIBRARIAN'
  | 'TOME_TACTIC_LIBRARIAN'
  | 'TOME_TOKEN_LIBRARIAN'
  | 'TOME_TROPHY_LIBRARIAN'
  | 'TRAINER'
  | 'TRIUMPHANT_EMBLEM_QUARTERMASTER'
  | 'UPGRADE_MERCHANT'
  | 'VANQUISHER_ARMOR_QUARTERMASTER'
  | 'VANQUISHER_QUARTERMASTER'
  | 'VAULT_KEEPER'
  | 'VERENTANES_GUARD'
  | 'VERY_SPECIAL_DYE_VENDOR'
  | 'VETERAN_RENOWN_GEAR_MERCHANT'
  | 'VICTORIOUS_QUARTERMASTER'
  | 'WARLORD_ARMOR_QUARTERMASTER'
  | 'WAR_CREST_VAULT_KEEPER'
  | 'WAR_EMBLEM_MERCHANT'
  | 'WAR_EMBLEM_QUARTERMASTER'
  | 'WAR_GUARD'
  | 'WEAPON_MERCHANT'
  | 'WOOD_CHOPPAZ_GUARD';

/** A connection to a list of items. */
export type CreaturesConnection = {
  readonly __typename?: 'CreaturesConnection';
  /** A list of edges. */
  readonly edges?: Maybe<ReadonlyArray<CreaturesEdge>>;
  /** A flattened list of the nodes. */
  readonly nodes?: Maybe<ReadonlyArray<Creature>>;
  /** Information to aid in pagination. */
  readonly pageInfo: PageInfo;
  /** Identifies the total count of items in the connection. */
  readonly totalCount: Scalars['Int']['output'];
};

/** An edge in a connection. */
export type CreaturesEdge = {
  readonly __typename?: 'CreaturesEdge';
  /** A cursor for use in pagination. */
  readonly cursor: Scalars['String']['output'];
  /** The item at the end of the edge. */
  readonly node: Creature;
};

export type DateTimeOperationFilterInput = {
  readonly eq?: InputMaybe<Scalars['DateTime']['input']>;
  readonly gt?: InputMaybe<Scalars['DateTime']['input']>;
  readonly gte?: InputMaybe<Scalars['DateTime']['input']>;
  readonly in?: InputMaybe<ReadonlyArray<InputMaybe<Scalars['DateTime']['input']>>>;
  readonly lt?: InputMaybe<Scalars['DateTime']['input']>;
  readonly lte?: InputMaybe<Scalars['DateTime']['input']>;
  readonly neq?: InputMaybe<Scalars['DateTime']['input']>;
  readonly ngt?: InputMaybe<Scalars['DateTime']['input']>;
  readonly ngte?: InputMaybe<Scalars['DateTime']['input']>;
  readonly nin?: InputMaybe<ReadonlyArray<InputMaybe<Scalars['DateTime']['input']>>>;
  readonly nlt?: InputMaybe<Scalars['DateTime']['input']>;
  readonly nlte?: InputMaybe<Scalars['DateTime']['input']>;
};

/** A connection to a list of items. */
export type DropsFromCreaturesConnection = {
  readonly __typename?: 'DropsFromCreaturesConnection';
  /** A list of edges. */
  readonly edges?: Maybe<ReadonlyArray<DropsFromCreaturesEdge>>;
  /** A flattened list of the nodes. */
  readonly nodes?: Maybe<ReadonlyArray<Creature>>;
  /** Information to aid in pagination. */
  readonly pageInfo: PageInfo;
  /** Identifies the total count of items in the connection. */
  readonly totalCount: Scalars['Int']['output'];
};

/** An edge in a connection. */
export type DropsFromCreaturesEdge = {
  readonly __typename?: 'DropsFromCreaturesEdge';
  /** A cursor for use in pagination. */
  readonly cursor: Scalars['String']['output'];
  /** The item at the end of the edge. */
  readonly node: Creature;
};

/** A connection to a list of items. */
export type DropsFromGameObjectsConnection = {
  readonly __typename?: 'DropsFromGameObjectsConnection';
  /** A list of edges. */
  readonly edges?: Maybe<ReadonlyArray<DropsFromGameObjectsEdge>>;
  /** A flattened list of the nodes. */
  readonly nodes?: Maybe<ReadonlyArray<GameObject>>;
  /** Information to aid in pagination. */
  readonly pageInfo: PageInfo;
  /** Identifies the total count of items in the connection. */
  readonly totalCount: Scalars['Int']['output'];
};

/** An edge in a connection. */
export type DropsFromGameObjectsEdge = {
  readonly __typename?: 'DropsFromGameObjectsEdge';
  /** A cursor for use in pagination. */
  readonly cursor: Scalars['String']['output'];
  /** The item at the end of the edge. */
  readonly node: GameObject;
};

export type DurationOperationFilterInput = {
  readonly eq?: InputMaybe<Scalars['Duration']['input']>;
  readonly gt?: InputMaybe<Scalars['Duration']['input']>;
  readonly gte?: InputMaybe<Scalars['Duration']['input']>;
  readonly in?: InputMaybe<ReadonlyArray<InputMaybe<Scalars['Duration']['input']>>>;
  readonly lt?: InputMaybe<Scalars['Duration']['input']>;
  readonly lte?: InputMaybe<Scalars['Duration']['input']>;
  readonly neq?: InputMaybe<Scalars['Duration']['input']>;
  readonly ngt?: InputMaybe<Scalars['Duration']['input']>;
  readonly ngte?: InputMaybe<Scalars['Duration']['input']>;
  readonly nin?: InputMaybe<ReadonlyArray<InputMaybe<Scalars['Duration']['input']>>>;
  readonly nlt?: InputMaybe<Scalars['Duration']['input']>;
  readonly nlte?: InputMaybe<Scalars['Duration']['input']>;
};

/** A colour of the client's equipment palette (tintpalette_equipment.csv), which items are coloured and dyed with */
export type Dye = {
  readonly __typename?: 'Dye';
  /** Diffuse colour */
  readonly diffuse: ColorValue;
  /** Dye id */
  readonly id: Scalars['ID']['output'];
  /** Dye name */
  readonly name: Scalars['String']['output'];
  /** Price in brass of the dye at dye merchants; null when they don't sell it */
  readonly price?: Maybe<Scalars['Int']['output']>;
  /** Races the palette marks the dye for (its race columns, whose use in the client is unconfirmed) */
  readonly races: ReadonlyArray<Race>;
  /** Specular colour */
  readonly specular: ColorValue;
};

/** Character equipment slots */
export type EquipSlot =
  | 'BACK'
  | 'BELT'
  | 'BODY'
  | 'BOOTS'
  | 'EITHER_HAND'
  | 'EVENT'
  | 'GLOVES'
  | 'HELM'
  | 'JEWELLERY1'
  | 'JEWELLERY2'
  | 'JEWELLERY3'
  | 'JEWELLERY4'
  | 'MAIN_HAND'
  | 'NONE'
  | 'OFF_HAND'
  | 'POCKET1'
  | 'POCKET2'
  | 'RANGED_WEAPON'
  | 'SHOULDER'
  | 'STANDARD'
  | 'TROPHY1'
  | 'TROPHY2'
  | 'TROPHY3'
  | 'TROPHY4'
  | 'TROPHY5';

export type EquipSlotOperationFilterInput = {
  readonly eq?: InputMaybe<EquipSlot>;
  readonly in?: InputMaybe<ReadonlyArray<EquipSlot>>;
  readonly neq?: InputMaybe<EquipSlot>;
  readonly nin?: InputMaybe<ReadonlyArray<EquipSlot>>;
};

export type Event = {
  readonly endTime?: Maybe<Scalars['DateTime']['output']>;
  readonly name: Scalars['String']['output'];
  readonly startTime: Scalars['DateTime']['output'];
};

/** A race as the map points name it: greenskins are one race */
export type Faction =
  | 'CHAOS'
  | 'DARK_ELF'
  | 'DWARF'
  | 'EMPIRE'
  | 'GREENSKIN'
  | 'HIGH_ELF';

export type FallKillDamage = KillDamageSource & {
  readonly __typename?: 'FallKillDamage';
  /** Ability information */
  readonly ability?: Maybe<AbilityInfo>;
  /** Damage amount */
  readonly damageAmount: Scalars['UnsignedInt']['output'];
};

export type FloatOperationFilterInput = {
  readonly eq?: InputMaybe<Scalars['Float']['input']>;
  readonly gt?: InputMaybe<Scalars['Float']['input']>;
  readonly gte?: InputMaybe<Scalars['Float']['input']>;
  readonly in?: InputMaybe<ReadonlyArray<InputMaybe<Scalars['Float']['input']>>>;
  readonly lt?: InputMaybe<Scalars['Float']['input']>;
  readonly lte?: InputMaybe<Scalars['Float']['input']>;
  readonly neq?: InputMaybe<Scalars['Float']['input']>;
  readonly ngt?: InputMaybe<Scalars['Float']['input']>;
  readonly ngte?: InputMaybe<Scalars['Float']['input']>;
  readonly nin?: InputMaybe<ReadonlyArray<InputMaybe<Scalars['Float']['input']>>>;
  readonly nlt?: InputMaybe<Scalars['Float']['input']>;
  readonly nlte?: InputMaybe<Scalars['Float']['input']>;
};

export type GameObject = SearchContent & {
  readonly __typename?: 'GameObject';
  readonly id: Scalars['ID']['output'];
  readonly modelName?: Maybe<Scalars['String']['output']>;
  /** The name of the Game Object */
  readonly name: Scalars['String']['output'];
  readonly questsFinisher: ReadonlyArray<Quest>;
  readonly questsStarter: ReadonlyArray<Quest>;
  readonly spawns: ReadonlyArray<GameObjectSpawn>;
};

export type GameObjectProtoFilterInput = {
  readonly and?: InputMaybe<ReadonlyArray<GameObjectProtoFilterInput>>;
  /** Name */
  readonly name?: InputMaybe<StringOperationFilterInput>;
  readonly or?: InputMaybe<ReadonlyArray<GameObjectProtoFilterInput>>;
};

export type GameObjectProtoSortInput = {
  readonly id?: InputMaybe<SortEnumType>;
  readonly name?: InputMaybe<SortEnumType>;
};

export type GameObjectSpawn = {
  readonly __typename?: 'GameObjectSpawn';
  readonly id: Scalars['ID']['output'];
  /** Position Info */
  readonly position: Position;
  /** Zone Info */
  readonly zone: Zone;
};

/** A connection to a list of items. */
export type GameObjectsConnection = {
  readonly __typename?: 'GameObjectsConnection';
  /** A list of edges. */
  readonly edges?: Maybe<ReadonlyArray<GameObjectsEdge>>;
  /** A flattened list of the nodes. */
  readonly nodes?: Maybe<ReadonlyArray<GameObject>>;
  /** Information to aid in pagination. */
  readonly pageInfo: PageInfo;
  /** Identifies the total count of items in the connection. */
  readonly totalCount: Scalars['Int']['output'];
};

/** An edge in a connection. */
export type GameObjectsEdge = {
  readonly __typename?: 'GameObjectsEdge';
  /** A cursor for use in pagination. */
  readonly cursor: Scalars['String']['output'];
  /** The item at the end of the edge. */
  readonly node: GameObject;
};

/** Character gender (body type) */
export type Gender =
  /** Female */
  | 'FEMALE'
  /** Male */
  | 'MALE';

export type Guild = SearchContent & {
  readonly __typename?: 'Guild';
  /** Recruiting brief description */
  readonly briefDescription: Scalars['String']['output'];
  /** Recruiting description */
  readonly description: Scalars['String']['output'];
  /** Guild heraldry */
  readonly heraldry: GuildHeraldry;
  /** Guild Id */
  readonly id: Scalars['ID']['output'];
  /** Guild leader */
  readonly leader?: Maybe<Character>;
  /** Guild level */
  readonly level: Scalars['UnsignedByte']['output'];
  /** Guild members */
  readonly members?: Maybe<MembersConnection>;
  /** Guild name */
  readonly name: Scalars['String']['output'];
  /** Guild ranks */
  readonly ranks: ReadonlyArray<GuildRank>;
  /** Guild realm */
  readonly realm: Realm;
};


export type GuildMembersArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
};

export type GuildFeudFilterInput = {
  readonly guild1Id: Scalars['ID']['input'];
  readonly guild2Id: Scalars['ID']['input'];
};

export type GuildFilterInput = {
  readonly and?: InputMaybe<ReadonlyArray<GuildFilterInput>>;
  /** Guild level */
  readonly level?: InputMaybe<UnsignedByteOperationFilterInput>;
  /** Guild name */
  readonly name?: InputMaybe<StringOperationFilterInput>;
  readonly or?: InputMaybe<ReadonlyArray<GuildFilterInput>>;
  /** Guild realm */
  readonly realm?: InputMaybe<RealmsOperationFilterInput>;
};

export type GuildHeraldry = {
  readonly __typename?: 'GuildHeraldry';
  /**
   * Primary Color
   * @deprecated Use primaryColor instead, which has the colour's values
   */
  readonly color1: Scalars['Int']['output'];
  /**
   * Secondary Color
   * @deprecated Use secondaryColor instead, which has the colour's values
   */
  readonly color2: Scalars['Int']['output'];
  /**
   * Emblem
   * @deprecated Use emblemDetails instead
   */
  readonly emblem: Scalars['Int']['output'];
  /** Emblem */
  readonly emblemDetails?: Maybe<HeraldryEmblem>;
  /**
   * Pattern
   * @deprecated Use patternDetails instead
   */
  readonly pattern: Scalars['Int']['output'];
  /** Background pattern */
  readonly patternDetails?: Maybe<HeraldryPattern>;
  /** Primary colour */
  readonly primaryColor?: Maybe<HeraldryColor>;
  /** Secondary colour */
  readonly secondaryColor?: Maybe<HeraldryColor>;
  /** Shape */
  readonly shape: Scalars['Int']['output'];
};

export type GuildInfoSortInput = {
  readonly level?: InputMaybe<SortEnumType>;
  readonly memberCount?: InputMaybe<SortEnumType>;
  readonly name?: InputMaybe<SortEnumType>;
};

export type GuildMember = {
  readonly __typename?: 'GuildMember';
  /** Character info */
  readonly character: Character;
  /** Guild */
  readonly guild: Guild;
  /** Guild rank */
  readonly rank: GuildRank;
};

export type GuildRank = {
  readonly __typename?: 'GuildRank';
  /** Rank name */
  readonly name: Scalars['String']['output'];
  /** Rank id */
  readonly rank: Scalars['UnsignedByte']['output'];
};

/** A connection to a list of items. */
export type GuildsConnection = {
  readonly __typename?: 'GuildsConnection';
  /** A list of edges. */
  readonly edges?: Maybe<ReadonlyArray<GuildsEdge>>;
  /** A flattened list of the nodes. */
  readonly nodes?: Maybe<ReadonlyArray<Guild>>;
  /** Information to aid in pagination. */
  readonly pageInfo: PageInfo;
  /** Identifies the total count of items in the connection. */
  readonly totalCount: Scalars['Int']['output'];
};

/** An edge in a connection. */
export type GuildsEdge = {
  readonly __typename?: 'GuildsEdge';
  /** A cursor for use in pagination. */
  readonly cursor: Scalars['String']['output'];
  /** The item at the end of the edge. */
  readonly node: Guild;
};

/** A colour of guild heraldry (heraldry_colors.csv) */
export type HeraldryColor = {
  readonly __typename?: 'HeraldryColor';
  /** Diffuse colour */
  readonly diffuse: ColorValue;
  /** Colour id */
  readonly id: Scalars['ID']['output'];
  /** Internal name; not shown in game */
  readonly name: Scalars['String']['output'];
  /** Races the heraldry editor offers the colour to */
  readonly races: ReadonlyArray<Race>;
  /** Specular colour */
  readonly specular: ColorValue;
};

/** An emblem of guild heraldry (heraldry_emblems.csv) */
export type HeraldryEmblem = {
  readonly __typename?: 'HeraldryEmblem';
  /** Figleaf figure part the client draws for the emblem; null for one it doesn't offer */
  readonly figurePartId?: Maybe<Scalars['Int']['output']>;
  /** Groups the variants of one emblem (Ahriman - 01 to 04 share one); its use in the client is unconfirmed */
  readonly group: Scalars['Int']['output'];
  /** Emblem id */
  readonly id: Scalars['ID']['output'];
  /** Internal name; not shown in game */
  readonly name: Scalars['String']['output'];
  /** Races the heraldry editor offers the emblem to */
  readonly races: ReadonlyArray<Race>;
};

/** A background pattern of guild heraldry (heraldry_patterns.csv), drawn on one banner shape */
export type HeraldryPattern = {
  readonly __typename?: 'HeraldryPattern';
  /** Figleaf figure part the client draws for the pattern; null for one it doesn't offer */
  readonly figurePartId?: Maybe<Scalars['Int']['output']>;
  /** Pattern id */
  readonly id: Scalars['ID']['output'];
  /** Internal name; not shown in game */
  readonly name: Scalars['String']['output'];
  /** Races the heraldry editor offers the pattern to */
  readonly races: ReadonlyArray<Race>;
  /** Banner shape (1-5) the pattern is drawn on */
  readonly shape: Scalars['Int']['output'];
};

/** A service a chapter's or war camp's map pin lists */
export type HubService =
  | 'APPRENTICE_CAREER_TRAINER'
  | 'APPRENTICE_RENOWN_TRAINER'
  | 'AUCTIONEER'
  | 'CAREER_TRAINER'
  | 'CRAFT_SUPPLY_MERCHANT'
  | 'FLIGHT_MASTER'
  | 'GENERAL_MERCHANTS'
  | 'HEALER'
  | 'KILL_COLLECTOR'
  | 'MAILBOX'
  | 'QUARTERMASTER'
  | 'RALLY_MASTER'
  | 'RECRUITS_EMBLEM_MERCHANT'
  | 'RECRUITS_MEDALLION_MERCHANT'
  | 'RENOWN_GEAR_MERCHANT'
  | 'RENOWN_TRAINER'
  | 'SIEGE_WEAPON_MERCHANT'
  | 'TRADESKILL_TRAINERS';

export type Icon = {
  readonly __typename?: 'Icon';
  /** Icon Id */
  readonly id: Scalars['ID']['output'];
  /** Name */
  readonly name: Scalars['String']['output'];
  /** URL to image file */
  readonly url?: Maybe<Scalars['String']['output']>;
};

export type IdOperationFilterInput = {
  readonly eq?: InputMaybe<Scalars['ID']['input']>;
  readonly in?: InputMaybe<ReadonlyArray<InputMaybe<Scalars['ID']['input']>>>;
  readonly neq?: InputMaybe<Scalars['ID']['input']>;
  readonly nin?: InputMaybe<ReadonlyArray<InputMaybe<Scalars['ID']['input']>>>;
};

export type InfluenceEntryFilterInput = {
  readonly and?: InputMaybe<ReadonlyArray<InfluenceEntryFilterInput>>;
  /** Name */
  readonly name?: InputMaybe<StringOperationFilterInput>;
  readonly or?: InputMaybe<ReadonlyArray<InfluenceEntryFilterInput>>;
};

export type InfluenceEntrySortInput = {
  readonly id?: InputMaybe<SortEnumType>;
  readonly name?: InputMaybe<SortEnumType>;
};

export type Instance = SearchContent & {
  readonly __typename?: 'Instance';
  /** Encounters */
  readonly encounters?: Maybe<ReadonlyArray<Maybe<InstanceEncounter>>>;
  /** Id */
  readonly id: Scalars['ID']['output'];
  /** Name */
  readonly name: Scalars['String']['output'];
  /** Zone information */
  readonly zone: Zone;
};

export type InstanceEncounter = {
  readonly __typename?: 'InstanceEncounter';
  /** Id */
  readonly id: Scalars['ID']['output'];
  /** Name */
  readonly name: Scalars['String']['output'];
};

export type InstanceEncounterRun = {
  readonly __typename?: 'InstanceEncounterRun';
  /** If the encounter was completed */
  readonly completed: Scalars['Boolean']['output'];
  /** Total deaths during the run */
  readonly deaths: Scalars['Int']['output'];
  /** Duration of the run in seconds */
  readonly duration: Scalars['Duration']['output'];
  /** Encounter info */
  readonly encounter?: Maybe<InstanceEncounter>;
  /** The Id of the encounter */
  readonly encounterId: Scalars['ID']['output'];
  /** End time of the run */
  readonly end: Scalars['DateTime']['output'];
  /** The unique id of the run */
  readonly id: Scalars['ID']['output'];
  /** Instance information */
  readonly instance: Instance;
  /** The Id of the instance */
  readonly instanceId: Scalars['ID']['output'];
  /** The Id of the instance run */
  readonly instanceRunId: Scalars['ID']['output'];
  /** Scoreboard entries */
  readonly scoreboardEntries: ReadonlyArray<InstanceEncounterRunScoreboardEntry>;
  /** Start time of the run */
  readonly start: Scalars['DateTime']['output'];
};

export type InstanceEncounterRunFilterInput = {
  readonly and?: InputMaybe<ReadonlyArray<InstanceEncounterRunFilterInput>>;
  readonly averageItemRating?: InputMaybe<FloatOperationFilterInput>;
  readonly completed?: InputMaybe<BooleanOperationFilterInput>;
  readonly encounterId?: InputMaybe<IdOperationFilterInput>;
  readonly end?: InputMaybe<DateTimeOperationFilterInput>;
  readonly id?: InputMaybe<IdOperationFilterInput>;
  readonly instanceId?: InputMaybe<IdOperationFilterInput>;
  readonly maxItemRating?: InputMaybe<UnsignedIntOperationFilterInput>;
  readonly minItemRating?: InputMaybe<UnsignedIntOperationFilterInput>;
  readonly or?: InputMaybe<ReadonlyArray<InstanceEncounterRunFilterInput>>;
  readonly scoreboardEntryCount?: InputMaybe<IntOperationFilterInput>;
  readonly start?: InputMaybe<DateTimeOperationFilterInput>;
  readonly totalDeaths?: InputMaybe<LongOperationFilterInput>;
};

export type InstanceEncounterRunScoreboardEntry = {
  readonly __typename?: 'InstanceEncounterRunScoreboardEntry';
  /** Archetype at the time of the run */
  readonly archetype: Archetype;
  /** Career at the time of the run */
  readonly career: Career;
  /** Character information */
  readonly character: Character;
  /** Damage */
  readonly damage: Scalars['UnsignedInt']['output'];
  /** Damage Received */
  readonly damageReceived: Scalars['UnsignedInt']['output'];
  /** Deaths */
  readonly deaths: Scalars['UnsignedInt']['output'];
  /** Guild at the time of the run */
  readonly guild?: Maybe<Guild>;
  /** Healing */
  readonly healing: Scalars['UnsignedInt']['output'];
  /** Healing of others */
  readonly healingOthers: Scalars['UnsignedInt']['output'];
  /** Healing of self */
  readonly healingReceived: Scalars['UnsignedInt']['output'];
  /** Healing of self */
  readonly healingSelf: Scalars['UnsignedInt']['output'];
  /** Total item rating */
  readonly itemRating: Scalars['UnsignedInt']['output'];
  /** Damage contributing to kills */
  readonly killDamage: Scalars['UnsignedInt']['output'];
  /** Level at the time of the run */
  readonly level: Scalars['UnsignedByte']['output'];
  /** Damage Prevented */
  readonly protection: Scalars['UnsignedInt']['output'];
  /** Protection of others */
  readonly protectionOthers: Scalars['UnsignedInt']['output'];
  /** Protection Received */
  readonly protectionReceived: Scalars['UnsignedInt']['output'];
  /** Protection of self */
  readonly protectionSelf: Scalars['UnsignedInt']['output'];
  /** Renown rank at the time of the run */
  readonly renownRank: Scalars['UnsignedByte']['output'];
  /** Resurrections */
  readonly resurrectionsDone: Scalars['UnsignedInt']['output'];
};

export type InstanceEncounterRunSortInput = {
  readonly end?: InputMaybe<SortEnumType>;
  readonly start?: InputMaybe<SortEnumType>;
};

/** A connection to a list of items. */
export type InstanceEncounterRunsConnection = {
  readonly __typename?: 'InstanceEncounterRunsConnection';
  /** Average deaths of all matching runs */
  readonly averageDeaths: Scalars['Float']['output'];
  /** Average duration of all matching runs */
  readonly averageDuration: Scalars['Duration']['output'];
  /** Number of completed runs of all matching runs */
  readonly completedCount: Scalars['Int']['output'];
  /** A list of edges. */
  readonly edges?: Maybe<ReadonlyArray<InstanceEncounterRunsEdge>>;
  /** Max duration of all matching runs */
  readonly maxDuration: Scalars['Duration']['output'];
  /** Median deaths of all matching runs */
  readonly medianDeaths: Scalars['Int']['output'];
  /** Median duration of all matching runs */
  readonly medianDuration: Scalars['Duration']['output'];
  /** Min duration of all matching runs */
  readonly minDuration: Scalars['Duration']['output'];
  /** A flattened list of the nodes. */
  readonly nodes?: Maybe<ReadonlyArray<InstanceEncounterRun>>;
  /** Information to aid in pagination. */
  readonly pageInfo: PageInfo;
  /** Identifies the total count of items in the connection. */
  readonly totalCount: Scalars['Int']['output'];
};

/** An edge in a connection. */
export type InstanceEncounterRunsEdge = {
  readonly __typename?: 'InstanceEncounterRunsEdge';
  /** A cursor for use in pagination. */
  readonly cursor: Scalars['String']['output'];
  /** The item at the end of the edge. */
  readonly node: InstanceEncounterRun;
};

export type InstanceFilterInput = {
  readonly and?: InputMaybe<ReadonlyArray<InstanceFilterInput>>;
  readonly id?: InputMaybe<IdOperationFilterInput>;
  readonly name?: InputMaybe<StringOperationFilterInput>;
  readonly or?: InputMaybe<ReadonlyArray<InstanceFilterInput>>;
};

export type InstanceRun = {
  readonly __typename?: 'InstanceRun';
  /** If all encounters have been completed */
  readonly completed: Scalars['Boolean']['output'];
  /** Total deaths during the run */
  readonly deaths: Scalars['Int']['output'];
  /** Duration of the run in seconds */
  readonly duration: Scalars['Duration']['output'];
  /** Encounters */
  readonly encounters: ReadonlyArray<InstanceEncounterRun>;
  /** End time of the run */
  readonly end: Scalars['DateTime']['output'];
  /** The unique id of the run */
  readonly id: Scalars['ID']['output'];
  /** Instance information */
  readonly instance: Instance;
  /** The id of the instance */
  readonly instanceId: Scalars['ID']['output'];
  /** Scoreboard entries */
  readonly scoreboardEntries: ReadonlyArray<InstanceRunScoreboardEntry>;
  /** Start time of the run */
  readonly start: Scalars['DateTime']['output'];
};

export type InstanceRunFilterInput = {
  readonly and?: InputMaybe<ReadonlyArray<InstanceRunFilterInput>>;
  readonly averageItemRating?: InputMaybe<FloatOperationFilterInput>;
  readonly completed?: InputMaybe<BooleanOperationFilterInput>;
  readonly completedEncounters?: InputMaybe<IntOperationFilterInput>;
  readonly end?: InputMaybe<DateTimeOperationFilterInput>;
  readonly id?: InputMaybe<IdOperationFilterInput>;
  readonly instanceId?: InputMaybe<IdOperationFilterInput>;
  readonly maxItemRating?: InputMaybe<UnsignedIntOperationFilterInput>;
  readonly minItemRating?: InputMaybe<UnsignedIntOperationFilterInput>;
  readonly or?: InputMaybe<ReadonlyArray<InstanceRunFilterInput>>;
  readonly scoreboardEntryCount?: InputMaybe<IntOperationFilterInput>;
  readonly start?: InputMaybe<DateTimeOperationFilterInput>;
  readonly totalDeaths?: InputMaybe<LongOperationFilterInput>;
};

export type InstanceRunScoreboardEntry = {
  readonly __typename?: 'InstanceRunScoreboardEntry';
  /** Archetype at the time of the run */
  readonly archetype: Archetype;
  /** Career at the time of the run */
  readonly career: Career;
  /** Character information */
  readonly character: Character;
  /** Damage */
  readonly damage: Scalars['UnsignedInt']['output'];
  /** Damage Received */
  readonly damageReceived: Scalars['UnsignedInt']['output'];
  /** Deaths */
  readonly deaths: Scalars['UnsignedInt']['output'];
  /** Guild at the time of the run */
  readonly guild?: Maybe<Guild>;
  /** Healing */
  readonly healing: Scalars['UnsignedInt']['output'];
  /** Healing of others */
  readonly healingOthers: Scalars['UnsignedInt']['output'];
  /** Healing of self */
  readonly healingReceived: Scalars['UnsignedInt']['output'];
  /** Healing of self */
  readonly healingSelf: Scalars['UnsignedInt']['output'];
  /** Total item rating */
  readonly itemRating: Scalars['UnsignedInt']['output'];
  /** Damage contributing to kills */
  readonly killDamage: Scalars['UnsignedInt']['output'];
  /** Level at the time of the run */
  readonly level: Scalars['UnsignedByte']['output'];
  /** Damage Prevented */
  readonly protection: Scalars['UnsignedInt']['output'];
  /** Protection of others */
  readonly protectionOthers: Scalars['UnsignedInt']['output'];
  /** Protection Received */
  readonly protectionReceived: Scalars['UnsignedInt']['output'];
  /** Protection of self */
  readonly protectionSelf: Scalars['UnsignedInt']['output'];
  /** Renown rank at the time of the run */
  readonly renownRank: Scalars['UnsignedByte']['output'];
  /** Resurrections */
  readonly resurrectionsDone: Scalars['UnsignedInt']['output'];
};

export type InstanceRunSortInput = {
  readonly end?: InputMaybe<SortEnumType>;
  readonly start?: InputMaybe<SortEnumType>;
};

/** A connection to a list of items. */
export type InstanceRunsConnection = {
  readonly __typename?: 'InstanceRunsConnection';
  /** Average deaths of all matching runs */
  readonly averageDeaths: Scalars['Float']['output'];
  /** Average duration of all matching runs */
  readonly averageDuration: Scalars['Duration']['output'];
  /** Number of completed runs of all matching runs */
  readonly completedCount: Scalars['Int']['output'];
  /** A list of edges. */
  readonly edges?: Maybe<ReadonlyArray<InstanceRunsEdge>>;
  /** Max duration of all matching runs */
  readonly maxDuration: Scalars['Duration']['output'];
  /** Median deaths of all matching runs */
  readonly medianDeaths: Scalars['Int']['output'];
  /** Median duration of all matching runs */
  readonly medianDuration: Scalars['Duration']['output'];
  /** Min duration of all matching runs */
  readonly minDuration: Scalars['Duration']['output'];
  /** A flattened list of the nodes. */
  readonly nodes?: Maybe<ReadonlyArray<InstanceRun>>;
  /** Information to aid in pagination. */
  readonly pageInfo: PageInfo;
  /** Identifies the total count of items in the connection. */
  readonly totalCount: Scalars['Int']['output'];
};

/** An edge in a connection. */
export type InstanceRunsEdge = {
  readonly __typename?: 'InstanceRunsEdge';
  /** A cursor for use in pagination. */
  readonly cursor: Scalars['String']['output'];
  /** The item at the end of the edge. */
  readonly node: InstanceRun;
};

export type InstanceSortInput = {
  readonly id?: InputMaybe<SortEnumType>;
  readonly name?: InputMaybe<SortEnumType>;
};

/** A connection to a list of items. */
export type InstancesConnection = {
  readonly __typename?: 'InstancesConnection';
  /** A list of edges. */
  readonly edges?: Maybe<ReadonlyArray<InstancesEdge>>;
  /** A flattened list of the nodes. */
  readonly nodes?: Maybe<ReadonlyArray<Instance>>;
  /** Information to aid in pagination. */
  readonly pageInfo: PageInfo;
  /** Identifies the total count of items in the connection. */
  readonly totalCount: Scalars['Int']['output'];
};

/** An edge in a connection. */
export type InstancesEdge = {
  readonly __typename?: 'InstancesEdge';
  /** A cursor for use in pagination. */
  readonly cursor: Scalars['String']['output'];
  /** The item at the end of the edge. */
  readonly node: Instance;
};

export type IntOperationFilterInput = {
  readonly eq?: InputMaybe<Scalars['Int']['input']>;
  readonly gt?: InputMaybe<Scalars['Int']['input']>;
  readonly gte?: InputMaybe<Scalars['Int']['input']>;
  readonly in?: InputMaybe<ReadonlyArray<InputMaybe<Scalars['Int']['input']>>>;
  readonly lt?: InputMaybe<Scalars['Int']['input']>;
  readonly lte?: InputMaybe<Scalars['Int']['input']>;
  readonly neq?: InputMaybe<Scalars['Int']['input']>;
  readonly ngt?: InputMaybe<Scalars['Int']['input']>;
  readonly ngte?: InputMaybe<Scalars['Int']['input']>;
  readonly nin?: InputMaybe<ReadonlyArray<InputMaybe<Scalars['Int']['input']>>>;
  readonly nlt?: InputMaybe<Scalars['Int']['input']>;
  readonly nlte?: InputMaybe<Scalars['Int']['input']>;
};

export type Item = SearchContent & {
  readonly __typename?: 'Item';
  readonly abilities: ReadonlyArray<Ability>;
  /** Armor value, block rating on shields */
  readonly armor: Scalars['UnsignedShort']['output'];
  /** Dye the item shows in its primary channel when undyed; for a dye item, the dye it applies (null removes dye) */
  readonly basePrimaryDye?: Maybe<Dye>;
  /** Dye the item shows in its secondary channel when undyed */
  readonly baseSecondaryDye?: Maybe<Dye>;
  readonly buffs: ReadonlyArray<Ability>;
  readonly careerRestriction: ReadonlyArray<Career>;
  /** Description */
  readonly description: Scalars['String']['output'];
  /** Weapon DPS */
  readonly dps: Scalars['UnsignedShort']['output'];
  /** Creatures that drop this item */
  readonly dropsFromCreatures?: Maybe<DropsFromCreaturesConnection>;
  /** Game Objects that drop this item */
  readonly dropsFromGameObjects?: Maybe<DropsFromGameObjectsConnection>;
  /** Whether the item can be dyed */
  readonly dyeable: Scalars['Boolean']['output'];
  readonly iconUrl: Scalars['URL']['output'];
  /** Id */
  readonly id: Scalars['ID']['output'];
  /** Item level */
  readonly itemLevel: Scalars['UnsignedByte']['output'];
  readonly itemSet?: Maybe<ItemSet>;
  /** Level requirement */
  readonly levelRequirement: Scalars['UnsignedByte']['output'];
  /** Model ID */
  readonly modelId?: Maybe<Scalars['UnsignedShort']['output']>;
  /** Name */
  readonly name: Scalars['String']['output'];
  readonly raceRestriction: ReadonlyArray<Race>;
  /** Rarity level */
  readonly rarity: ItemRarity;
  /** Renown rank requirement */
  readonly renownRankRequirement: Scalars['UnsignedByte']['output'];
  /** Chapters that reward this item */
  readonly rewardedFromChapters?: Maybe<RewardedFromChaptersConnection>;
  /** Quests that reward this item */
  readonly rewardedFromQuests?: Maybe<RewardedFromQuestsConnection>;
  /** Character equipment slot */
  readonly slot: EquipSlot;
  /** Vendors that sell this item */
  readonly soldByVendors?: Maybe<SoldByVendorsConnection>;
  /** Weapon speed */
  readonly speed: Scalars['UnsignedShort']['output'];
  readonly stats: ReadonlyArray<ItemStat>;
  /** Number of talisman slots */
  readonly talismanSlots: Scalars['UnsignedByte']['output'];
  /** Whether the item is a two-handed weapon; an alternate appearance must match it */
  readonly twoHanded: Scalars['Boolean']['output'];
  /** Type */
  readonly type: ItemType;
  /** Unique equipped */
  readonly uniqueEquipped: Scalars['Boolean']['output'];
  /** Whether a character can use or equip the item, and the requirements it doesn't meet, as the game checks them; null when there is no such character */
  readonly usableBy?: Maybe<ItemUsability>;
  /** Vendors that trade this item */
  readonly usedToPurchase?: Maybe<UsedToPurchaseConnection>;
};


export type ItemDropsFromCreaturesArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
};


export type ItemDropsFromGameObjectsArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
};


export type ItemRewardedFromChaptersArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
};


export type ItemRewardedFromQuestsArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
};


export type ItemSoldByVendorsArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
};


export type ItemUsableByArgs = {
  characterId: Scalars['ID']['input'];
};


export type ItemUsedToPurchaseArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
  slot?: InputMaybe<EquipSlot>;
  usableByCareer?: InputMaybe<Career>;
};

export type ItemBindType =
  /** Bound to account on equip */
  | 'ACCOUNT_BIND_ON_EQUIP'
  /** Bound to account on pickup */
  | 'ACCOUNT_BIND_ON_PICKUP'
  /** Bound to character on equip */
  | 'BIND_ON_EQUIP'
  /** Bound to character on pickup */
  | 'BIND_ON_PICKUP'
  /** Not Bound */
  | 'NONE';

export type ItemExpirationTimeType =
  /** Time offset is absolute (i.e. unix timestamp) */
  | 'ABSOLUTE'
  /** Time offset is when a live event ends. */
  | 'LIVE_EVENT'
  /** Time offset is relative to current time */
  | 'RELATIVE'
  /** This will expire on a hardcoded time (after next zandri expedition) */
  | 'ZANDRI_EXPEDITION';

export type ItemExpirationType =
  /** Normal non expiring items */
  | 'NON_EXPIRING'
  /** Expire stats on equip */
  | 'ON_EQUIP'
  /** Expire starts on pickup */
  | 'ON_PICKUP';

/** Item filtering options */
export type ItemFilterInput = {
  readonly and?: InputMaybe<ReadonlyArray<ItemFilterInput>>;
  /** Armor value, block rating on shields */
  readonly armor?: InputMaybe<UnsignedShortOperationFilterInput>;
  /** Description */
  readonly description?: InputMaybe<StringOperationFilterInput>;
  /** Weapon DPS */
  readonly dps?: InputMaybe<UnsignedShortOperationFilterInput>;
  /** Item Id */
  readonly id?: InputMaybe<IdOperationFilterInput>;
  /** Item level */
  readonly itemLevel?: InputMaybe<UnsignedByteOperationFilterInput>;
  /** Level requirement */
  readonly levelRequirement?: InputMaybe<UnsignedByteOperationFilterInput>;
  /** Name */
  readonly name?: InputMaybe<StringOperationFilterInput>;
  readonly or?: InputMaybe<ReadonlyArray<ItemFilterInput>>;
  /** Rarity level */
  readonly rarity?: InputMaybe<ItemRarityOperationFilterInput>;
  /** Renown rank requirement */
  readonly renownRankRequirement?: InputMaybe<UnsignedByteOperationFilterInput>;
  /** Character equipment slot */
  readonly slot?: InputMaybe<EquipSlotOperationFilterInput>;
  /** Weapon speed */
  readonly speed?: InputMaybe<UnsignedShortOperationFilterInput>;
  /** Number of talisman slots */
  readonly talismanSlots?: InputMaybe<UnsignedByteOperationFilterInput>;
  /** Type */
  readonly type?: InputMaybe<ItemTypeOperationFilterInput>;
  /** Unique equipped */
  readonly uniqueEquipped?: InputMaybe<BooleanOperationFilterInput>;
};

export type ItemRarity =
  | 'COMMON'
  | 'MYTHIC'
  | 'RARE'
  | 'UNCOMMON'
  | 'UTILITY'
  | 'VERY_RARE';

export type ItemRarityOperationFilterInput = {
  readonly eq?: InputMaybe<ItemRarity>;
  readonly in?: InputMaybe<ReadonlyArray<ItemRarity>>;
  readonly neq?: InputMaybe<ItemRarity>;
  readonly nin?: InputMaybe<ReadonlyArray<ItemRarity>>;
};

export type ItemSet = SearchContent & {
  readonly __typename?: 'ItemSet';
  readonly bonuses: ReadonlyArray<ItemSetBonus>;
  readonly id: Scalars['ID']['output'];
  readonly items: ReadonlyArray<Item>;
  readonly level: Scalars['UnsignedByte']['output'];
  readonly name: Scalars['String']['output'];
};

export type ItemSetBonus = {
  readonly __typename?: 'ItemSetBonus';
  readonly bonus: ItemSetBonusValue;
  readonly itemsRequired: Scalars['UnsignedByte']['output'];
};

export type ItemSetBonusValue = Ability | ItemStat;

/** Item sorting options */
export type ItemSortInput = {
  /** Armor value, block rating on shields */
  readonly armor?: InputMaybe<SortEnumType>;
  /** Description */
  readonly description?: InputMaybe<SortEnumType>;
  /** Weapon DPS */
  readonly dps?: InputMaybe<SortEnumType>;
  /** Item Id */
  readonly id?: InputMaybe<SortEnumType>;
  /** Item level */
  readonly itemLevel?: InputMaybe<SortEnumType>;
  /** Level requirement */
  readonly levelRequirement?: InputMaybe<SortEnumType>;
  /** Name */
  readonly name?: InputMaybe<SortEnumType>;
  /** Rarity level */
  readonly rarity?: InputMaybe<SortEnumType>;
  /** Renown rank requirement */
  readonly renownRankRequirement?: InputMaybe<SortEnumType>;
  /** Character equipment slot */
  readonly slot?: InputMaybe<SortEnumType>;
  /** Weapon speed */
  readonly speed?: InputMaybe<SortEnumType>;
  /** Number of talisman slots */
  readonly talismanSlots?: InputMaybe<SortEnumType>;
  /** Type */
  readonly type?: InputMaybe<SortEnumType>;
};

export type ItemStat = {
  readonly __typename?: 'ItemStat';
  /** Percentage */
  readonly percentage: Scalars['Boolean']['output'];
  /** Stat */
  readonly stat: Stat;
  /** Value */
  readonly value: Scalars['Short']['output'];
};

export type ItemType =
  | 'ACCESSORY'
  | 'ADVANCED_MOUNT'
  | 'AXE'
  | 'BASIC_MOUNT'
  | 'BASIC_SHIELD'
  | 'BOW'
  | 'CHARM'
  | 'CRAFTING'
  | 'CROSSBOW'
  | 'CURRENCY'
  | 'DAGGER'
  | 'DYE'
  | 'ENHANCEMENT'
  | 'EXPERT_SHIELD'
  | 'GUN'
  | 'HAMMER'
  | 'HEAVY_ARMOR'
  | 'LANCE'
  | 'LIGHT_ARMOR'
  | 'MARKETING'
  | 'MEDIUM_ARMOR'
  | 'MEDIUM_ROBE'
  | 'NONE'
  | 'PISTOL'
  | 'POTION'
  | 'QUEST'
  | 'REFINER_TOOL'
  | 'REPEATING_CROSSBOW'
  | 'ROBE'
  | 'SALVAGING'
  | 'SHIELD'
  | 'SIEGE'
  | 'SPEAR'
  | 'STAFF'
  | 'SWORD'
  | 'TELEPORT'
  | 'TELEPORT_GROUP'
  | 'TREASURE_CHEST'
  | 'TREASURE_KEY'
  | 'TROPHY';

export type ItemTypeOperationFilterInput = {
  readonly eq?: InputMaybe<ItemType>;
  readonly in?: InputMaybe<ReadonlyArray<ItemType>>;
  readonly neq?: InputMaybe<ItemType>;
  readonly nin?: InputMaybe<ReadonlyArray<ItemType>>;
};

/** A requirement of an item a character doesn't meet */
export type ItemUnusableReason =
  /** The item is for other careers */
  | 'CAREER'
  /** The character's level is below the item's */
  | 'LEVEL'
  /** The item is for other races */
  | 'RACE'
  /** The character's renown rank is below the item's */
  | 'RENOWN_RANK'
  /** The character's career lacks a skill the item needs, such as a weapon or armour type */
  | 'SKILL'
  /** The item needs a Tome of Knowledge unlock to equip that the character doesn't have */
  | 'TOME_OF_KNOWLEDGE';

/** Whether a character can use an item, and why not */
export type ItemUsability = {
  readonly __typename?: 'ItemUsability';
  readonly character: Character;
  /** The item's requirements the character doesn't meet; empty when it can use the item */
  readonly reasons: ReadonlyArray<ItemUnusableReason>;
  /** True when the character meets all the item's requirements, so it can use or equip it */
  readonly usable: Scalars['Boolean']['output'];
};

/** A connection to a list of items. */
export type ItemsConnection = {
  readonly __typename?: 'ItemsConnection';
  /** A list of edges. */
  readonly edges?: Maybe<ReadonlyArray<ItemsEdge>>;
  /** A flattened list of the nodes. */
  readonly nodes?: Maybe<ReadonlyArray<Item>>;
  /** Information to aid in pagination. */
  readonly pageInfo: PageInfo;
  /** Identifies the total count of items in the connection. */
  readonly totalCount: Scalars['Int']['output'];
};

/** An edge in a connection. */
export type ItemsEdge = {
  readonly __typename?: 'ItemsEdge';
  /** A cursor for use in pagination. */
  readonly cursor: Scalars['String']['output'];
  /** The item at the end of the edge. */
  readonly node: Item;
};

export type Keep = Location & SearchContent & {
  readonly __typename?: 'Keep';
  /** The realm that holds the keep now. */
  readonly currentRealm: Realm;
  /** The unique identifier of the keep. */
  readonly id: Scalars['ID']['output'];
  /** The name of the keep. */
  readonly name: Scalars['String']['output'];
  readonly position: Position;
  /** The realm the keep belongs to when its campaign starts. */
  readonly realm: Realm;
};

/** A keep's pin on a zone's map */
export type KeepMapPoint = Location & MapPoint & {
  readonly __typename?: 'KeepMapPoint';
  /** If false, the pin stays where it falls on a round map, cut to the circle, instead of being moved to its edge */
  readonly allowGutter: Scalars['Boolean']['output'];
  /** Icon set of an objective's or keep's states */
  readonly iconSet?: Maybe<Scalars['UnsignedByte']['output']>;
  /** Unique identifier of the map point */
  readonly id: Scalars['ID']['output'];
  /** Place of the point in its zone's mappoints.xml; the client numbers the pins in this order */
  readonly index: Scalars['UnsignedShort']['output'];
  /** The keep */
  readonly keep?: Maybe<Keep>;
  /** Live event the pin shows during only; null is always */
  readonly liveEvent?: Maybe<LiveEvent>;
  /** Icon (mapicons.xml); null is the pin type's default (mappointdefaults.csv) */
  readonly mapIcon?: Maybe<Scalars['UnsignedShort']['output']>;
  /** Internal name of the point */
  readonly name: Scalars['String']['output'];
  /** Objective whose state the pin shows */
  readonly objective?: Maybe<Objective>;
  /**
   * Objective whose state the pin shows
   * @deprecated Use objective instead
   */
  readonly objectiveId?: Maybe<Scalars['UnsignedShort']['output']>;
  /** Where the point is; its zone is not always the zone whose map lists it */
  readonly position: Position;
};

export type Kill = {
  readonly __typename?: 'Kill';
  /** List of all enemy players contributing to the kill */
  readonly attackers: ReadonlyArray<Attacker>;
  /**
   * Damage by attacker and source
   * @deprecated Use 'damageSources' instead
   */
  readonly damage: ReadonlyArray<KillDamage>;
  /** Damage by attacker and source */
  readonly damageSources: ReadonlyArray<KillDamageSource>;
  /** The player who landed the killing blow */
  readonly deathblow?: Maybe<Character>;
  /** Kill Id */
  readonly id: Scalars['ID']['output'];
  /** Scenario instance, null if not in a scenario */
  readonly instance?: Maybe<ScenarioRecord>;
  /** Specifies the instance of a scenario this kill happened in */
  readonly instanceId?: Maybe<Scalars['ID']['output']>;
  /** Position of the victim at the time of the kill */
  readonly position: Position;
  /** Scenario, null if not in a scenario */
  readonly scenario?: Maybe<Scenario>;
  /**
   * ScenarioId, 0 if not in a scenario
   * @deprecated Field no longer supported
   */
  readonly scenarioId?: Maybe<Scalars['ID']['output']>;
  /** Scenario information */
  readonly scenarioRecord?: Maybe<ScenarioRecord>;
  /** Skirmish information */
  readonly skirmish?: Maybe<Skirmish>;
  /** UTC Timestamp */
  readonly time: Scalars['DateTime']['output'];
  /** The total renown generated from the kill, including AAO modifiers */
  readonly totalRenown: Scalars['UnsignedInt']['output'];
  /** The victim */
  readonly victim: Victim;
};

export type KillDamage = {
  readonly __typename?: 'KillDamage';
  /** Ability information */
  readonly ability?: Maybe<AbilityInfo>;
  /** The character doing the damage */
  readonly attacker?: Maybe<Character>;
  /** Type of attacker */
  readonly attackerType: KillDamageAttackerType;
  /** Damage amount */
  readonly damageAmount: Scalars['UnsignedInt']['output'];
  /** Type of damage source */
  readonly damageType: KillDamageSourceType;
};

export type KillDamageAttackerType =
  | 'OTHER'
  | 'PLAYER';

export type KillDamageSource = {
  /** Damage amount */
  readonly damageAmount: Scalars['UnsignedInt']['output'];
};

export type KillDamageSourceType =
  | 'ABILITY'
  | 'FALL_DAMAGE'
  | 'OTHER';

export type KillFilterInput = {
  readonly and?: InputMaybe<ReadonlyArray<KillFilterInput>>;
  /** Percent of the total damage done by the killer */
  readonly damagePercent?: InputMaybe<UnsignedByteOperationFilterInput>;
  /** Specifies the instance of a scenario this kill happened in */
  readonly instanceId?: InputMaybe<IdOperationFilterInput>;
  readonly killerCareer?: InputMaybe<CareerLineOperationFilterInput>;
  readonly killerCharacterId?: InputMaybe<IdOperationFilterInput>;
  readonly killerGuildId?: InputMaybe<IdOperationFilterInput>;
  readonly killerLevel?: InputMaybe<UnsignedByteOperationFilterInput>;
  readonly killerRenownRank?: InputMaybe<UnsignedByteOperationFilterInput>;
  /** Number of assists */
  readonly numAssists?: InputMaybe<UnsignedIntOperationFilterInput>;
  readonly or?: InputMaybe<ReadonlyArray<KillFilterInput>>;
  /** ScenarioId, 0 if not in a scenario */
  readonly scenarioId?: InputMaybe<IdOperationFilterInput>;
  /** Id of the skirmish the kill happened in */
  readonly skirmishId?: InputMaybe<IdOperationFilterInput>;
  /** UTC Timestamp */
  readonly time?: InputMaybe<DateTimeOperationFilterInput>;
  readonly victimCareer?: InputMaybe<CareerLineOperationFilterInput>;
  readonly victimCharacterId?: InputMaybe<IdOperationFilterInput>;
  readonly victimGuildId?: InputMaybe<IdOperationFilterInput>;
  readonly victimLevel?: InputMaybe<UnsignedByteOperationFilterInput>;
  readonly victimRenownRank?: InputMaybe<UnsignedByteOperationFilterInput>;
  /** Zone Id */
  readonly zoneId?: InputMaybe<IdOperationFilterInput>;
};

export type KillGuildLeaderboardEntry = {
  readonly __typename?: 'KillGuildLeaderboardEntry';
  /** Number of deaths */
  readonly deaths: Scalars['Int']['output'];
  /** Guild information */
  readonly guild: Guild;
  /** Number of kills */
  readonly kills: Scalars['Int']['output'];
  /** Rank */
  readonly rank: Scalars['Int']['output'];
};

export type KillLeaderboardEntry = {
  readonly __typename?: 'KillLeaderboardEntry';
  /** Character information */
  readonly character: Character;
  /** Number of deaths */
  readonly deaths: Scalars['Int']['output'];
  /** Number of kills */
  readonly kills: Scalars['Int']['output'];
  /** Rank */
  readonly rank: Scalars['Int']['output'];
};

/** A connection to a list of items. */
export type KillsConnection = {
  readonly __typename?: 'KillsConnection';
  /** A list of edges. */
  readonly edges?: Maybe<ReadonlyArray<KillsEdge>>;
  /** A flattened list of the nodes. */
  readonly nodes?: Maybe<ReadonlyArray<Kill>>;
  /** Information to aid in pagination. */
  readonly pageInfo: PageInfo;
  /** Identifies the total count of items in the connection. */
  readonly totalCount: Scalars['Int']['output'];
};

/** An edge in a connection. */
export type KillsEdge = {
  readonly __typename?: 'KillsEdge';
  /** A cursor for use in pagination. */
  readonly cursor: Scalars['String']['output'];
  /** The item at the end of the edge. */
  readonly node: Kill;
};

export type KillsHeatmapPoint = {
  readonly __typename?: 'KillsHeatmapPoint';
  readonly count: Scalars['UnsignedInt']['output'];
  readonly x: Scalars['UnsignedInt']['output'];
  readonly y: Scalars['UnsignedInt']['output'];
};

/** Major or minor landmark */
export type LandmarkImportance =
  | 'MAJOR'
  | 'MINOR';

/** A landmark's pin on a zone's map */
export type LandmarkMapPoint = Location & MapPoint & SearchContent & {
  readonly __typename?: 'LandmarkMapPoint';
  /** If false, the pin stays where it falls on a round map, cut to the circle, instead of being moved to its edge */
  readonly allowGutter: Scalars['Boolean']['output'];
  /** War Journal glyphs the landmark needs */
  readonly glyphs: ReadonlyArray<Scalars['UnsignedShort']['output']>;
  /** Icon set of an objective's or keep's states */
  readonly iconSet?: Maybe<Scalars['UnsignedByte']['output']>;
  /** Unique identifier of the map point */
  readonly id: Scalars['ID']['output'];
  /** Major or minor landmark */
  readonly importance: LandmarkImportance;
  /** Place of the point in its zone's mappoints.xml; the client numbers the pins in this order */
  readonly index: Scalars['UnsignedShort']['output'];
  /** Live event the pin shows during only; null is always */
  readonly liveEvent?: Maybe<LiveEvent>;
  /** Icon (mapicons.xml); null is the pin type's default (mappointdefaults.csv) */
  readonly mapIcon?: Maybe<Scalars['UnsignedShort']['output']>;
  /** Internal name of the point */
  readonly name: Scalars['String']['output'];
  /** Number of the point in its zone (its id in mappoints.xml) */
  readonly number: Scalars['UnsignedShort']['output'];
  /** Where the point is; its zone is not always the zone whose map lists it */
  readonly position: Position;
  /** Special kind of landmark, given to the map tooltip */
  readonly specialType?: Maybe<Scalars['UnsignedShort']['output']>;
};

/** A connection to a list of items. */
export type LeaderboardConnection = {
  readonly __typename?: 'LeaderboardConnection';
  /** A list of edges. */
  readonly edges?: Maybe<ReadonlyArray<LeaderboardEdge>>;
  /** A flattened list of the nodes. */
  readonly nodes?: Maybe<ReadonlyArray<RankedLeaderboardCharacter>>;
  /** Information to aid in pagination. */
  readonly pageInfo: PageInfo;
};

/** An edge in a connection. */
export type LeaderboardEdge = {
  readonly __typename?: 'LeaderboardEdge';
  /** A cursor for use in pagination. */
  readonly cursor: Scalars['String']['output'];
  /** The item at the end of the edge. */
  readonly node: RankedLeaderboardCharacter;
};

export type ListFilterInputTypeOfScenarioScoreboardEntryFilterInput = {
  readonly all?: InputMaybe<ScenarioScoreboardEntryFilterInput>;
  readonly any?: InputMaybe<Scalars['Boolean']['input']>;
  readonly none?: InputMaybe<ScenarioScoreboardEntryFilterInput>;
  readonly some?: InputMaybe<ScenarioScoreboardEntryFilterInput>;
};

export type ListIdOperationFilterInput = {
  readonly all?: InputMaybe<IdOperationFilterInput>;
  readonly any?: InputMaybe<Scalars['Boolean']['input']>;
  readonly none?: InputMaybe<IdOperationFilterInput>;
  readonly some?: InputMaybe<IdOperationFilterInput>;
};

export type LiveEvent = Event & SearchContent & {
  readonly __typename?: 'LiveEvent';
  readonly endTime: Scalars['DateTime']['output'];
  readonly id: Scalars['ID']['output'];
  readonly name: Scalars['String']['output'];
  readonly startTime: Scalars['DateTime']['output'];
};

export type Location = {
  /** Name */
  readonly name: Scalars['String']['output'];
  /** Position */
  readonly position: Position;
};

export type LongOperationFilterInput = {
  readonly eq?: InputMaybe<Scalars['Long']['input']>;
  readonly gt?: InputMaybe<Scalars['Long']['input']>;
  readonly gte?: InputMaybe<Scalars['Long']['input']>;
  readonly in?: InputMaybe<ReadonlyArray<InputMaybe<Scalars['Long']['input']>>>;
  readonly lt?: InputMaybe<Scalars['Long']['input']>;
  readonly lte?: InputMaybe<Scalars['Long']['input']>;
  readonly neq?: InputMaybe<Scalars['Long']['input']>;
  readonly ngt?: InputMaybe<Scalars['Long']['input']>;
  readonly ngte?: InputMaybe<Scalars['Long']['input']>;
  readonly nin?: InputMaybe<ReadonlyArray<InputMaybe<Scalars['Long']['input']>>>;
  readonly nlt?: InputMaybe<Scalars['Long']['input']>;
  readonly nlte?: InputMaybe<Scalars['Long']['input']>;
};

/** A point of a zone's map (its mappoints.xml): a pin, a zone transition or a text point. Each kind is a type of its own */
export type MapPoint = {
  /** Place of the point in its zone's mappoints.xml; the client numbers the pins in this order */
  readonly index: Scalars['UnsignedShort']['output'];
  /** Internal name of the point */
  readonly name: Scalars['String']['output'];
  /** Where the point is; its zone is not always the zone whose map lists it */
  readonly position: Position;
};

export type MapSetup = {
  readonly __typename?: 'MapSetup';
  /** The unique id of the map setup */
  readonly id: Scalars['ID']['output'];
  /** The NW corner X coordinate of the map */
  readonly nwCornerX: Scalars['Int']['output'];
  /** The NW corner Y coordinate of the map */
  readonly nwCornerY: Scalars['Int']['output'];
  /** The SE corner X coordinate of the map */
  readonly seCornerX: Scalars['Int']['output'];
  /** The SE corner Y coordinate of the map */
  readonly seCornerY: Scalars['Int']['output'];
};

/** Side of its point a map text is drawn from */
export type MapTextAnchor =
  | 'CENTER'
  | 'LEFT'
  | 'RIGHT';

/** A connection to a list of items. */
export type MembersConnection = {
  readonly __typename?: 'MembersConnection';
  /** A list of edges. */
  readonly edges?: Maybe<ReadonlyArray<MembersEdge>>;
  /** A flattened list of the nodes. */
  readonly nodes?: Maybe<ReadonlyArray<GuildMember>>;
  /** Information to aid in pagination. */
  readonly pageInfo: PageInfo;
  /** Identifies the total count of items in the connection. */
  readonly totalCount: Scalars['Int']['output'];
};

/** An edge in a connection. */
export type MembersEdge = {
  readonly __typename?: 'MembersEdge';
  /** A cursor for use in pagination. */
  readonly cursor: Scalars['String']['output'];
  /** The item at the end of the edge. */
  readonly node: GuildMember;
};

export type NullableOfCreatureTitleOperationFilterInput = {
  readonly eq?: InputMaybe<CreatureTitle>;
  readonly in?: InputMaybe<ReadonlyArray<InputMaybe<CreatureTitle>>>;
  readonly neq?: InputMaybe<CreatureTitle>;
  readonly nin?: InputMaybe<ReadonlyArray<InputMaybe<CreatureTitle>>>;
};

export type NullableOfTomeSectionOperationFilterInput = {
  readonly eq?: InputMaybe<TomeOfKnowledgeSection>;
  readonly in?: InputMaybe<ReadonlyArray<InputMaybe<TomeOfKnowledgeSection>>>;
  readonly neq?: InputMaybe<TomeOfKnowledgeSection>;
  readonly nin?: InputMaybe<ReadonlyArray<InputMaybe<TomeOfKnowledgeSection>>>;
};

/** An objective of any kind: battlefield, keep, city or scenario (the objectives table) */
export type Objective = {
  readonly __typename?: 'Objective';
  /** Objective id */
  readonly id: Scalars['ID']['output'];
  /** Whether it is a battlefield (RvR) objective */
  readonly isBattlefield: Scalars['Boolean']['output'];
  /** Whether it is a city objective */
  readonly isCity: Scalars['Boolean']['output'];
  /** Objective level */
  readonly level: Scalars['Int']['output'];
  /** Objective name */
  readonly name: Scalars['String']['output'];
  /** Zone the objective is in; null for none */
  readonly zone?: Maybe<Zone>;
  /** Percent of zone control the objective grants Destruction */
  readonly zoneControlPercentDestruction: Scalars['Int']['output'];
  /** Percent of zone control the objective grants Order */
  readonly zoneControlPercentOrder: Scalars['Int']['output'];
};

/** Information about pagination in a connection. */
export type PageInfo = {
  readonly __typename?: 'PageInfo';
  /** When paginating forwards, the cursor to continue. */
  readonly endCursor?: Maybe<Scalars['String']['output']>;
  /** Indicates whether more edges exist following the set defined by the clients arguments. */
  readonly hasNextPage: Scalars['Boolean']['output'];
  /** Indicates whether more edges exist prior the set defined by the clients arguments. */
  readonly hasPreviousPage: Scalars['Boolean']['output'];
  /** When paginating backwards, the cursor to continue. */
  readonly startCursor?: Maybe<Scalars['String']['output']>;
};

export type PlayerFeudFilterInput = {
  readonly player1Id: Scalars['ID']['input'];
  readonly player2Id: Scalars['ID']['input'];
};

/** Damage dealt by a player */
export type PlayerKillDamage = KillDamageSource & {
  readonly __typename?: 'PlayerKillDamage';
  /** By ability */
  readonly abilities: ReadonlyArray<AbilityKillDamage>;
  /** The character doing the damage */
  readonly attacker?: Maybe<Character>;
  /** Amount of damage dealt */
  readonly damageAmount: Scalars['UnsignedInt']['output'];
};

export type Position = {
  readonly __typename?: 'Position';
  /** The map setup of the zone */
  readonly mapSetup?: Maybe<MapSetup>;
  /** Zone X position */
  readonly x: Scalars['UnsignedShort']['output'];
  /** Zone Y position */
  readonly y: Scalars['UnsignedShort']['output'];
  /** Z position */
  readonly z: Scalars['UnsignedShort']['output'];
  /** Zone Info */
  readonly zone?: Maybe<Zone>;
  /** ZoneId */
  readonly zoneId: Scalars['UnsignedShort']['output'];
};

export type PublicQuest = Location & SearchContent & {
  readonly __typename?: 'PublicQuest';
  readonly difficulty: PublicQuestDifficulty;
  readonly id: Scalars['ID']['output'];
  readonly name: Scalars['String']['output'];
  readonly position: Position;
  readonly type: PublicQuestType;
};

export type PublicQuestDifficulty =
  | 'EASY'
  | 'HARD'
  | 'MEDIUM'
  | 'VERY_HARD';

/** A public quest's pin on a zone's map */
export type PublicQuestMapPoint = Location & MapPoint & {
  readonly __typename?: 'PublicQuestMapPoint';
  /** Where Destruction's pin is, when the map shows a neutral quest to each realm at its own place */
  readonly destructionPosition?: Maybe<Position>;
  /** Difficulty of the public quest */
  readonly difficulty: PublicQuestDifficulty;
  /** Icon set of the pin */
  readonly iconSet?: Maybe<Scalars['UnsignedByte']['output']>;
  /** Unique identifier of the public quest */
  readonly id: Scalars['ID']['output'];
  /** Place of the point in its zone's mappoints.xml; the client numbers the pins in this order */
  readonly index: Scalars['UnsignedShort']['output'];
  /** Live event the public quest runs during only; null is always */
  readonly liveEvent?: Maybe<LiveEvent>;
  /** Name of the public quest */
  readonly name: Scalars['String']['output'];
  /** Highest group size the tooltip suggests; null is no upper end */
  readonly playersMax?: Maybe<Scalars['UnsignedByte']['output']>;
  /** Lowest group size the tooltip suggests */
  readonly playersMin: Scalars['UnsignedByte']['output'];
  /** Where the pin is; Order's when Destruction has a pin of its own */
  readonly position: Position;
  /** Highest rank the tooltip shows the quest for; null is no upper end */
  readonly rankMax?: Maybe<Scalars['UnsignedByte']['output']>;
  /** Lowest rank the tooltip shows the quest for */
  readonly rankMin: Scalars['UnsignedByte']['output'];
  /** Realm that may take part; NEUTRAL is both */
  readonly realm?: Maybe<Realm>;
  /** Rewards the tooltip shows; null is none given */
  readonly rewards?: Maybe<PublicQuestRewards>;
};

/** Rewards a public quest's map tooltip shows */
export type PublicQuestRewards =
  | 'ADVANCED'
  | 'BASIC'
  | 'NORMAL';

export type PublicQuestType =
  | 'CITY_SIEGE'
  | 'FORTRESS'
  | 'KEEP'
  | 'LIVE_EVENT'
  | 'NONE'
  | 'PUBLIC_QUEST';

export type Query = {
  readonly __typename?: 'Query';
  /** Get an ability by its ID. */
  readonly ability?: Maybe<AbilityInfo>;
  /** Number of characters participating in one or more kills, per hour. The period is expanded to whole hours and can be at most 31 days. Recent hours are only included once they have been processed, which happens shortly after they end. */
  readonly activeCharactersSeries: ReadonlyArray<ActiveCharactersPoint>;
  /** Get one character */
  readonly character?: Maybe<Character>;
  /** Query for CharacterRatings matching a filter */
  readonly characterRatings?: Maybe<CharacterRatingsConnection>;
  /** Query for characters matching a filter */
  readonly characters?: Maybe<CharactersConnection>;
  /** Get one creature */
  readonly creature?: Maybe<Creature>;
  /** Query for creatures matching a filter */
  readonly creatures?: Maybe<CreaturesConnection>;
  readonly events: ReadonlyArray<Event>;
  /** Get one game object */
  readonly gameObject?: Maybe<GameObject>;
  /** Query for game objects matching a filter */
  readonly gameObjects?: Maybe<GameObjectsConnection>;
  /** Get one guild */
  readonly guild?: Maybe<Guild>;
  /** Query for guilds matching a filter */
  readonly guilds?: Maybe<GuildsConnection>;
  /** Get information on an instance */
  readonly instance?: Maybe<Instance>;
  /** Get information on an instance encounter run */
  readonly instanceEncounterRun?: Maybe<InstanceEncounterRun>;
  /** Query for instance encounter runs matching a filter */
  readonly instanceEncounterRuns?: Maybe<InstanceEncounterRunsConnection>;
  /** Get information on an instance run */
  readonly instanceRun?: Maybe<InstanceRun>;
  /** Query for instance runs matching a filter */
  readonly instanceRuns?: Maybe<InstanceRunsConnection>;
  /** Query for instances matching a filter */
  readonly instances?: Maybe<InstancesConnection>;
  /** Get one item by Id */
  readonly item?: Maybe<Item>;
  /** Query for items matching a filter */
  readonly items?: Maybe<ItemsConnection>;
  /** Get one kill */
  readonly kill?: Maybe<Kill>;
  /** Query for kills matching a filter */
  readonly kills?: Maybe<KillsConnection>;
  readonly killsHeatmap: ReadonlyArray<KillsHeatmapPoint>;
  readonly monthlyGuildKillLeaderboard: ReadonlyArray<KillGuildLeaderboardEntry>;
  readonly monthlyKillLeaderboard: ReadonlyArray<KillLeaderboardEntry>;
  /** Get one guild */
  readonly quest?: Maybe<Quest>;
  /** Query for quests matching a filter */
  readonly quests?: Maybe<QuestsConnection>;
  readonly rankedSeason?: Maybe<RankedSeason>;
  readonly rankedSeasons: ReadonlyArray<RankedSeason>;
  /** Get scenario result from instance id */
  readonly scenario?: Maybe<ScenarioRecord>;
  /** Query for scenario records matching a filter */
  readonly scenarios?: Maybe<ScenarioRecordsConnection>;
  /** Unified search */
  readonly search?: Maybe<SearchConnection>;
  /** Get one skirmish */
  readonly skirmish?: Maybe<Skirmish>;
  /** Query for skirmishes records matching a filter */
  readonly skirmishes?: Maybe<SkirmishesConnection>;
  /** Query for Tome of Knowledge Achievement entries matching a filter */
  readonly tomeOfKnowledgeAchievementEntries?: Maybe<TomeOfKnowledgeAchievementEntriesConnection>;
  /** Get one Tome of Knowledge Achievement entry by Id */
  readonly tomeOfKnowledgeAchievementEntry?: Maybe<TomeOfKnowledgeAchievementEntry>;
  /** Get one Tome of Knowledge Achievement subtype by Id */
  readonly tomeOfKnowledgeAchievementSubType?: Maybe<TomeOfKnowledgeAchievementType>;
  /** Get one Tome of Knowledge Achievement type by Id */
  readonly tomeOfKnowledgeAchievementType?: Maybe<TomeOfKnowledgeAchievementType>;
  /** Query for Tome of Knowledge Achievement subtypes matching a filter */
  readonly tomeOfKnowledgeAchievementTypes: ReadonlyArray<TomeOfKnowledgeAchievementType>;
  /** Query for Tome of Knowledge entries matching a filter */
  readonly tomeOfKnowledgeEntries?: Maybe<TomeOfKnowledgeEntriesConnection>;
  /** Get one Tome of Knowledge entry by Id */
  readonly tomeOfKnowledgeEntry?: Maybe<TomeOfKnowledgeEntry>;
  /** Get top skirmishes in last seven days */
  readonly topSkirmishes: ReadonlyArray<Skirmish>;
  /** Query for War Journal entries matching a filter */
  readonly warJournalEntries?: Maybe<ReadonlyArray<Maybe<WarJournalEntry>>>;
  /** Get one War Journal Entry by Id */
  readonly warJournalEntry?: Maybe<WarJournalEntry>;
  /** Get one War Journal Storyline by Id */
  readonly warJournalStoryline?: Maybe<WarJournalStoryline>;
  /** Query for War Journal Storylines matching a filter */
  readonly warJournalStorylines: ReadonlyArray<WarJournalStoryline>;
  readonly weeklyGuildKillLeaderboard: ReadonlyArray<KillGuildLeaderboardEntry>;
  readonly weeklyKillLeaderboard: ReadonlyArray<KillLeaderboardEntry>;
  /** Get one Zone by Id */
  readonly zone?: Maybe<Zone>;
};


export type QueryAbilityArgs = {
  id: Scalars['ID']['input'];
};


export type QueryActiveCharactersSeriesArgs = {
  career?: InputMaybe<Career>;
  from: Scalars['DateTime']['input'];
  maxLevel?: InputMaybe<Scalars['Byte']['input']>;
  minLevel?: InputMaybe<Scalars['Byte']['input']>;
  realm?: InputMaybe<Realm>;
  to: Scalars['DateTime']['input'];
};


export type QueryCharacterArgs = {
  id: Scalars['ID']['input'];
};


export type QueryCharacterRatingsArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
  order?: InputMaybe<ReadonlyArray<CharacterRatingSortInput>>;
  where?: InputMaybe<CharacterRatingFilterInput>;
};


export type QueryCharactersArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
  order?: InputMaybe<ReadonlyArray<CharacterSortInput>>;
  where?: InputMaybe<CharacterFilterInput>;
};


export type QueryCreatureArgs = {
  id: Scalars['ID']['input'];
};


export type QueryCreaturesArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
  order?: InputMaybe<ReadonlyArray<CreatureSortInput>>;
  where?: InputMaybe<CreatureFilterInput>;
};


export type QueryGameObjectArgs = {
  id: Scalars['ID']['input'];
};


export type QueryGameObjectsArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
  order?: InputMaybe<ReadonlyArray<GameObjectProtoSortInput>>;
  where?: InputMaybe<GameObjectProtoFilterInput>;
};


export type QueryGuildArgs = {
  id: Scalars['ID']['input'];
};


export type QueryGuildsArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
  order?: InputMaybe<ReadonlyArray<GuildInfoSortInput>>;
  where?: InputMaybe<GuildFilterInput>;
};


export type QueryInstanceArgs = {
  id: Scalars['ID']['input'];
};


export type QueryInstanceEncounterRunArgs = {
  id: Scalars['ID']['input'];
};


export type QueryInstanceEncounterRunsArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
  order?: InputMaybe<ReadonlyArray<InstanceEncounterRunSortInput>>;
  where?: InputMaybe<InstanceEncounterRunFilterInput>;
};


export type QueryInstanceRunArgs = {
  id: Scalars['ID']['input'];
};


export type QueryInstanceRunsArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
  order?: InputMaybe<ReadonlyArray<InstanceRunSortInput>>;
  where?: InputMaybe<InstanceRunFilterInput>;
};


export type QueryInstancesArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
  order?: InputMaybe<ReadonlyArray<InstanceSortInput>>;
  where?: InputMaybe<InstanceFilterInput>;
};


export type QueryItemArgs = {
  id: Scalars['ID']['input'];
};


export type QueryItemsArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  hasStats?: InputMaybe<ReadonlyArray<Stat>>;
  last?: InputMaybe<Scalars['Int']['input']>;
  order?: InputMaybe<ReadonlyArray<ItemSortInput>>;
  usableByCareer?: InputMaybe<Career>;
  usableByCharacter?: InputMaybe<Scalars['ID']['input']>;
  where?: InputMaybe<ItemFilterInput>;
};


export type QueryKillArgs = {
  id: Scalars['ID']['input'];
  includeAssists?: Scalars['Boolean']['input'];
};


export type QueryKillsArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  from?: InputMaybe<Scalars['Long']['input']>;
  guildFeudFilter?: InputMaybe<GuildFeudFilterInput>;
  includeAssists?: InputMaybe<Scalars['Boolean']['input']>;
  instanceId?: InputMaybe<Scalars['String']['input']>;
  killerGuildId?: InputMaybe<Scalars['ID']['input']>;
  killerId?: InputMaybe<Scalars['ID']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
  playerFeudFilter?: InputMaybe<PlayerFeudFilterInput>;
  scenarioId?: InputMaybe<Scalars['ID']['input']>;
  soloOnly?: Scalars['Boolean']['input'];
  to?: InputMaybe<Scalars['Long']['input']>;
  victimGuildId?: InputMaybe<Scalars['ID']['input']>;
  victimId?: InputMaybe<Scalars['ID']['input']>;
  where?: InputMaybe<KillFilterInput>;
  zoneId?: InputMaybe<Scalars['ID']['input']>;
};


export type QueryKillsHeatmapArgs = {
  from?: InputMaybe<Scalars['Long']['input']>;
  instanceId?: InputMaybe<Scalars['ID']['input']>;
  killerGuildId?: InputMaybe<Scalars['ID']['input']>;
  killerId?: InputMaybe<Scalars['ID']['input']>;
  soloOnly?: Scalars['Boolean']['input'];
  to?: InputMaybe<Scalars['Long']['input']>;
  victimGuildId?: InputMaybe<Scalars['ID']['input']>;
  victimId?: InputMaybe<Scalars['ID']['input']>;
  zoneId?: InputMaybe<Scalars['ID']['input']>;
};


export type QueryMonthlyGuildKillLeaderboardArgs = {
  month: Scalars['Int']['input'];
  year: Scalars['Int']['input'];
};


export type QueryMonthlyKillLeaderboardArgs = {
  month: Scalars['Int']['input'];
  year: Scalars['Int']['input'];
};


export type QueryQuestArgs = {
  id: Scalars['ID']['input'];
};


export type QueryQuestsArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
  order?: InputMaybe<ReadonlyArray<QuestSortInput>>;
  where?: InputMaybe<QuestFilterInput>;
};


export type QueryRankedSeasonArgs = {
  id?: InputMaybe<Scalars['ID']['input']>;
};


export type QueryScenarioArgs = {
  id: Scalars['ID']['input'];
};


export type QueryScenariosArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  characterId?: InputMaybe<Scalars['ID']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  from?: InputMaybe<Scalars['Long']['input']>;
  guildId?: InputMaybe<Scalars['ID']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
  premadeOnly?: InputMaybe<Scalars['Boolean']['input']>;
  queueType?: InputMaybe<ScenarioQueueType>;
  scenarioId?: InputMaybe<Scalars['ID']['input']>;
  to?: InputMaybe<Scalars['Long']['input']>;
  where?: InputMaybe<ScenarioRecordFilterInput>;
  wins?: InputMaybe<Scalars['Boolean']['input']>;
};


export type QuerySearchArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
  query: Scalars['String']['input'];
};


export type QuerySkirmishArgs = {
  id: Scalars['ID']['input'];
};


export type QuerySkirmishesArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  characterId?: InputMaybe<Scalars['ID']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  guildId?: InputMaybe<Scalars['ID']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
  where?: InputMaybe<SkirmishFilterInput>;
};


export type QueryTomeOfKnowledgeAchievementEntriesArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
  where?: InputMaybe<TomeOfKnowledgeAchievementEntryFilterInput>;
};


export type QueryTomeOfKnowledgeAchievementEntryArgs = {
  id: Scalars['ID']['input'];
};


export type QueryTomeOfKnowledgeAchievementSubTypeArgs = {
  id: Scalars['ID']['input'];
};


export type QueryTomeOfKnowledgeAchievementTypeArgs = {
  id: Scalars['ID']['input'];
};


export type QueryTomeOfKnowledgeEntriesArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
  where?: InputMaybe<TomeOfKnowledgeEntryFilterInput>;
};


export type QueryTomeOfKnowledgeEntryArgs = {
  id: Scalars['ID']['input'];
};


export type QueryWarJournalEntriesArgs = {
  where?: InputMaybe<WarJournalEntryFilterInput>;
};


export type QueryWarJournalEntryArgs = {
  id: Scalars['ID']['input'];
};


export type QueryWarJournalStorylineArgs = {
  id: Scalars['ID']['input'];
};


export type QueryWarJournalStorylinesArgs = {
  where?: InputMaybe<WarJournalStorylineFilterInput>;
};


export type QueryWeeklyGuildKillLeaderboardArgs = {
  week: Scalars['Int']['input'];
  year: Scalars['Int']['input'];
};


export type QueryWeeklyKillLeaderboardArgs = {
  week: Scalars['Int']['input'];
  year: Scalars['Int']['input'];
};


export type QueryZoneArgs = {
  id: Scalars['ID']['input'];
};

/** Info about a quest */
export type Quest = SearchContent & {
  readonly __typename?: 'Quest';
  /** Available to careers */
  readonly careerRestriction: ReadonlyArray<Career>;
  /** Number of choice rewards */
  readonly choiceCount: Scalars['UnsignedByte']['output'];
  /** Description */
  readonly description?: Maybe<Scalars['String']['output']>;
  /** Expiration time */
  readonly expireTime?: Maybe<Scalars['Duration']['output']>;
  /** Gold reward (in copper coins) */
  readonly gold: Scalars['UnsignedInt']['output'];
  /** Id of the quest */
  readonly id: Scalars['ID']['output'];
  /** Journal Entry Text */
  readonly journalEntry?: Maybe<Scalars['String']['output']>;
  /** Maximum level */
  readonly maxLevel: Scalars['UnsignedByte']['output'];
  /** Maximum renown */
  readonly maxRenown: Scalars['UnsignedByte']['output'];
  /** Minimum level */
  readonly minLevel: Scalars['UnsignedByte']['output'];
  /** Minimum renown */
  readonly minRenown: Scalars['UnsignedByte']['output'];
  /** Name */
  readonly name: Scalars['String']['output'];
  /** Objectives */
  readonly objectives: ReadonlyArray<QuestObjective>;
  /** Available to races */
  readonly raceRestriction: ReadonlyArray<Race>;
  /** Repeatable time, if repeatable type is set */
  readonly repeatableTime: Scalars['Duration']['output'];
  /** Repeatable type */
  readonly repeatableType: QuestRepeatableType;
  /** Choice rewards */
  readonly rewardsChoice: ReadonlyArray<QuestReward>;
  /** Given rewards */
  readonly rewardsGiven: ReadonlyArray<QuestReward>;
  /** Creatures starting quest */
  readonly starterCreatures: ReadonlyArray<Creature>;
  /** Quest Type */
  readonly type: QuestTypeFlagsFlags;
  /** XP Reward */
  readonly xp: Scalars['UnsignedInt']['output'];
};

export type QuestFilterInput = {
  readonly and?: InputMaybe<ReadonlyArray<QuestFilterInput>>;
  readonly careerRestriction?: InputMaybe<CareerMaskOperationFilterInput>;
  readonly expireTime?: InputMaybe<DurationOperationFilterInput>;
  /** Money Reward in copper coins */
  readonly gold?: InputMaybe<UnsignedIntOperationFilterInput>;
  readonly id?: InputMaybe<IdOperationFilterInput>;
  /** Minimum level to accept quest */
  readonly minLevel?: InputMaybe<UnsignedByteOperationFilterInput>;
  readonly name?: InputMaybe<StringOperationFilterInput>;
  readonly or?: InputMaybe<ReadonlyArray<QuestFilterInput>>;
  readonly raceRestriction?: InputMaybe<RaceMaskOperationFilterInput>;
  /** Realm of the NPCs that give the quest; NEUTRAL if none do or they are of more than one realm */
  readonly realm?: InputMaybe<RealmsOperationFilterInput>;
  /** Repeat time for the quest if repeatableType is not None */
  readonly repeatableTime?: InputMaybe<DurationOperationFilterInput>;
  readonly repeatableType?: InputMaybe<QuestRepeatableTypeOperationFilterInput>;
  readonly type?: InputMaybe<QuestTypeFlagsOperationFilterInput>;
  /** XP Reward */
  readonly xp?: InputMaybe<UnsignedIntOperationFilterInput>;
};

/** Info about a quest objective */
export type QuestObjective = {
  readonly __typename?: 'QuestObjective';
  /** Number of times the objective needs to be done */
  readonly count: Scalars['UnsignedInt']['output'];
  /** Objective description */
  readonly description: Scalars['String']['output'];
};

export type QuestRepeatableType =
  /** Repeatable */
  | 'DONE'
  /** Not repeatable */
  | 'NONE'
  /** Each Week */
  | 'WEEKLY';

export type QuestRepeatableTypeOperationFilterInput = {
  readonly eq?: InputMaybe<QuestRepeatableType>;
  readonly in?: InputMaybe<ReadonlyArray<QuestRepeatableType>>;
  readonly neq?: InputMaybe<QuestRepeatableType>;
  readonly nin?: InputMaybe<ReadonlyArray<QuestRepeatableType>>;
};

/** Info about a quest reward */
export type QuestReward = {
  readonly __typename?: 'QuestReward';
  /** Number of items rewarded */
  readonly count: Scalars['UnsignedShort']['output'];
  /** Item rewarded */
  readonly item: Item;
};

export type QuestSortInput = {
  readonly careerRestriction?: InputMaybe<SortEnumType>;
  /** Money Reward in copper coins */
  readonly gold?: InputMaybe<SortEnumType>;
  readonly id?: InputMaybe<SortEnumType>;
  /** Minimum level to accept quest */
  readonly minLevel?: InputMaybe<SortEnumType>;
  readonly name?: InputMaybe<SortEnumType>;
  readonly raceRestriction?: InputMaybe<SortEnumType>;
  readonly type?: InputMaybe<SortEnumType>;
  /** XP Reward */
  readonly xp?: InputMaybe<SortEnumType>;
};

export type QuestTypeFlags =
  | 'EPIC'
  | 'GROUP'
  | 'NONE'
  | 'PLAYER_KILL'
  | 'RV_R'
  | 'TOME'
  | 'TRAVEL';

export type QuestTypeFlagsFlags = {
  readonly __typename?: 'QuestTypeFlagsFlags';
  readonly isEpic: Scalars['Boolean']['output'];
  readonly isGroup: Scalars['Boolean']['output'];
  readonly isNone: Scalars['Boolean']['output'];
  readonly isPlayerKill: Scalars['Boolean']['output'];
  readonly isRvR: Scalars['Boolean']['output'];
  readonly isTome: Scalars['Boolean']['output'];
  readonly isTravel: Scalars['Boolean']['output'];
};

export type QuestTypeFlagsFlagsInput = {
  readonly isEpic?: InputMaybe<Scalars['Boolean']['input']>;
  readonly isGroup?: InputMaybe<Scalars['Boolean']['input']>;
  readonly isNone?: InputMaybe<Scalars['Boolean']['input']>;
  readonly isPlayerKill?: InputMaybe<Scalars['Boolean']['input']>;
  readonly isRvR?: InputMaybe<Scalars['Boolean']['input']>;
  readonly isTome?: InputMaybe<Scalars['Boolean']['input']>;
  readonly isTravel?: InputMaybe<Scalars['Boolean']['input']>;
};

export type QuestTypeFlagsOperationFilterInput = {
  readonly eq?: InputMaybe<QuestTypeFlagsFlagsInput>;
  readonly in?: InputMaybe<ReadonlyArray<QuestTypeFlagsFlagsInput>>;
  readonly neq?: InputMaybe<QuestTypeFlagsFlagsInput>;
  readonly nin?: InputMaybe<ReadonlyArray<QuestTypeFlagsFlagsInput>>;
};

/** A connection to a list of items. */
export type QuestsConnection = {
  readonly __typename?: 'QuestsConnection';
  /** A list of edges. */
  readonly edges?: Maybe<ReadonlyArray<QuestsEdge>>;
  /** A flattened list of the nodes. */
  readonly nodes?: Maybe<ReadonlyArray<Quest>>;
  /** Information to aid in pagination. */
  readonly pageInfo: PageInfo;
  /** Identifies the total count of items in the connection. */
  readonly totalCount: Scalars['Int']['output'];
};

/** An edge in a connection. */
export type QuestsEdge = {
  readonly __typename?: 'QuestsEdge';
  /** A cursor for use in pagination. */
  readonly cursor: Scalars['String']['output'];
  /** The item at the end of the edge. */
  readonly node: Quest;
};

/** Player Races */
export type Race =
  | 'CHAOS'
  | 'DARK_ELF'
  | 'DWARF'
  | 'EMPIRE'
  | 'GOBLIN'
  | 'HIGH_ELF'
  | 'ORC';

export type RaceMask =
  | 'CHAOS'
  | 'DARK_ELF'
  | 'DWARF'
  | 'EMPIRE'
  | 'GOBLIN'
  | 'HIGH_ELF'
  | 'ORC';

export type RaceMaskFlagsInput = {
  readonly isChaos?: InputMaybe<Scalars['Boolean']['input']>;
  readonly isDarkElf?: InputMaybe<Scalars['Boolean']['input']>;
  readonly isDwarf?: InputMaybe<Scalars['Boolean']['input']>;
  readonly isEmpire?: InputMaybe<Scalars['Boolean']['input']>;
  readonly isGoblin?: InputMaybe<Scalars['Boolean']['input']>;
  readonly isHighElf?: InputMaybe<Scalars['Boolean']['input']>;
  readonly isOrc?: InputMaybe<Scalars['Boolean']['input']>;
};

export type RaceMaskOperationFilterInput = {
  readonly eq?: InputMaybe<RaceMaskFlagsInput>;
  readonly in?: InputMaybe<ReadonlyArray<RaceMaskFlagsInput>>;
  readonly neq?: InputMaybe<RaceMaskFlagsInput>;
  readonly nin?: InputMaybe<ReadonlyArray<RaceMaskFlagsInput>>;
};

export type RankedLeaderboardCharacter = {
  readonly __typename?: 'RankedLeaderboardCharacter';
  /** Rank within career */
  readonly careerRank: Scalars['UnsignedInt']['output'];
  readonly character: Character;
  /** Draws */
  readonly draws: Scalars['UnsignedInt']['output'];
  readonly guild?: Maybe<Guild>;
  /** Losses */
  readonly losses: Scalars['UnsignedInt']['output'];
  /** Matches needed */
  readonly matchesNeeded: Scalars['UnsignedInt']['output'];
  /** Rank */
  readonly rank: Scalars['UnsignedInt']['output'];
  /** Rating */
  readonly rating: Scalars['UnsignedInt']['output'];
  /** Rating type */
  readonly ratingType: RankedLeaderboardRatingType;
  /** Renown rank after last match in season */
  readonly renownRank: Scalars['UnsignedByte']['output'];
  /** Season ID */
  readonly seasonId: Scalars['UnsignedShort']['output'];
  /** Wins */
  readonly wins: Scalars['UnsignedInt']['output'];
};

export type RankedLeaderboardRatingType =
  | 'RANKED_GROUP'
  | 'RANKED_SOLO';

export type RankedSeason = {
  readonly __typename?: 'RankedSeason';
  readonly end: Scalars['DateTime']['output'];
  /** Season ID */
  readonly id: Scalars['ID']['output'];
  readonly leaderboard?: Maybe<LeaderboardConnection>;
  /** Is main season or off season */
  readonly mainSeason: Scalars['Boolean']['output'];
  /** Season name */
  readonly name: Scalars['String']['output'];
  readonly start: Scalars['DateTime']['output'];
};


export type RankedSeasonLeaderboardArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
  type: RankedLeaderboardRatingType;
  where?: InputMaybe<CharacterSeasonStatsFilterInput>;
};

export type RatingType =
  | 'CASUAL'
  | 'CITY'
  | 'RANKED_GROUP'
  | 'RANKED_SOLO';

export type RatingTypeOperationFilterInput = {
  readonly eq?: InputMaybe<RatingType>;
  readonly in?: InputMaybe<ReadonlyArray<RatingType>>;
  readonly neq?: InputMaybe<RatingType>;
  readonly nin?: InputMaybe<ReadonlyArray<RatingType>>;
};

export type Realm =
  /** Destruction */
  | 'DESTRUCTION'
  /** No realm */
  | 'NEUTRAL'
  /** Order */
  | 'ORDER';

export type RealmsOperationFilterInput = {
  readonly eq?: InputMaybe<Realm>;
  readonly in?: InputMaybe<ReadonlyArray<Realm>>;
  readonly neq?: InputMaybe<Realm>;
  readonly nin?: InputMaybe<ReadonlyArray<Realm>>;
};

/** A connection to a list of items. */
export type RewardedFromChaptersConnection = {
  readonly __typename?: 'RewardedFromChaptersConnection';
  /** A list of edges. */
  readonly edges?: Maybe<ReadonlyArray<RewardedFromChaptersEdge>>;
  /** A flattened list of the nodes. */
  readonly nodes?: Maybe<ReadonlyArray<Chapter>>;
  /** Information to aid in pagination. */
  readonly pageInfo: PageInfo;
  /** Identifies the total count of items in the connection. */
  readonly totalCount: Scalars['Int']['output'];
};

/** An edge in a connection. */
export type RewardedFromChaptersEdge = {
  readonly __typename?: 'RewardedFromChaptersEdge';
  /** A cursor for use in pagination. */
  readonly cursor: Scalars['String']['output'];
  /** The item at the end of the edge. */
  readonly node: Chapter;
};

/** A connection to a list of items. */
export type RewardedFromQuestsConnection = {
  readonly __typename?: 'RewardedFromQuestsConnection';
  /** A list of edges. */
  readonly edges?: Maybe<ReadonlyArray<RewardedFromQuestsEdge>>;
  /** A flattened list of the nodes. */
  readonly nodes?: Maybe<ReadonlyArray<Quest>>;
  /** Information to aid in pagination. */
  readonly pageInfo: PageInfo;
  /** Identifies the total count of items in the connection. */
  readonly totalCount: Scalars['Int']['output'];
};

/** An edge in a connection. */
export type RewardedFromQuestsEdge = {
  readonly __typename?: 'RewardedFromQuestsEdge';
  /** A cursor for use in pagination. */
  readonly cursor: Scalars['String']['output'];
  /** The item at the end of the edge. */
  readonly node: Quest;
};

export type Scenario = SearchContent & {
  readonly __typename?: 'Scenario';
  /** The unique id of the scenario */
  readonly id: Scalars['ID']['output'];
  /** The name of the scenario */
  readonly name: Scalars['String']['output'];
  /** Zone information */
  readonly zone: Zone;
};

export type ScenarioEnabledType =
  | 'ALWAYS_ENABLED'
  | 'BY_COMMAND'
  | 'DEVELOPER'
  | 'DISABLED'
  | 'NORMAL';

export type ScenarioQueueType =
  /** City Sieges */
  | 'CITY_SIEGE'
  /** Group Ranked scenarios */
  | 'GROUP_RANKED'
  /** Discordant scenarios */
  | 'SOLO'
  /** Solo Ranked scenarios */
  | 'SOLO_RANKED'
  /** Normal scenarios */
  | 'STANDARD';

export type ScenarioRecord = {
  readonly __typename?: 'ScenarioRecord';
  /** The end time of the scenario */
  readonly endTime: Scalars['DateTime']['output'];
  /** Scenario instance Id */
  readonly id: Scalars['ID']['output'];
  /** The kills that occurred in the scenario */
  readonly kills: ReadonlyArray<Kill>;
  /** Total number of deaths in the scenario */
  readonly numDeaths: Scalars['Long']['output'];
  /** Total number of players in the scenario */
  readonly numPlayers: Scalars['Int']['output'];
  /** Points for each team, 0 is order, 1 is destruction */
  readonly points: ReadonlyArray<Maybe<Scalars['UnsignedInt']['output']>>;
  /** Queue type */
  readonly queueType: Scalars['UnsignedByte']['output'];
  /** Scenario information */
  readonly scenario: Scenario;
  /** Scenario Id */
  readonly scenarioId: Scalars['ID']['output'];
  /** Scoreboard entries */
  readonly scoreboardEntries: ReadonlyArray<ScenarioScoreboardEntry>;
  /** The skirmishes that occurred in the scenario */
  readonly skirmishes: ReadonlyArray<Skirmish>;
  /** The start time of the scenario */
  readonly startTime: Scalars['DateTime']['output'];
  /** Scenario tier */
  readonly tier: Scalars['UnsignedByte']['output'];
  /** If the scenario was ended by surrender */
  readonly wasSurrender: Scalars['Boolean']['output'];
  /** Winning team, 0 is order, 1 is destruction */
  readonly winner?: Maybe<Scalars['UnsignedByte']['output']>;
};

export type ScenarioRecordFilterInput = {
  readonly and?: InputMaybe<ReadonlyArray<ScenarioRecordFilterInput>>;
  /** The end time of the scenario */
  readonly endTime?: InputMaybe<DateTimeOperationFilterInput>;
  /** Scenario instance Id */
  readonly id?: InputMaybe<IdOperationFilterInput>;
  /** Total number of deaths in the scenario */
  readonly numDeaths?: InputMaybe<LongOperationFilterInput>;
  /** Total number of players in the scenario */
  readonly numPlayers?: InputMaybe<IntOperationFilterInput>;
  readonly or?: InputMaybe<ReadonlyArray<ScenarioRecordFilterInput>>;
  /** Queue type */
  readonly queueType?: InputMaybe<UnsignedByteOperationFilterInput>;
  /** Scenario Id */
  readonly scenarioId?: InputMaybe<IdOperationFilterInput>;
  /** Scoreboard entries */
  readonly scoreboardEntries?: InputMaybe<ListFilterInputTypeOfScenarioScoreboardEntryFilterInput>;
  /** The start time of the scenario */
  readonly startTime?: InputMaybe<DateTimeOperationFilterInput>;
  /** Scenario tier */
  readonly tier?: InputMaybe<UnsignedByteOperationFilterInput>;
  /** If scenario ended by surrender */
  readonly wasSurrender?: InputMaybe<BooleanOperationFilterInput>;
  /** Winning team, 0 is order, 1 is destruction */
  readonly winner?: InputMaybe<UnsignedByteOperationFilterInput>;
};

/** A connection to a list of items. */
export type ScenarioRecordsConnection = {
  readonly __typename?: 'ScenarioRecordsConnection';
  /** Average duration of all matching scenarios */
  readonly averageDuration: Scalars['Duration']['output'];
  /** Average number of kills of all matching scenarios */
  readonly averageKills: Scalars['Float']['output'];
  /** Average number of players of all matching scenarios */
  readonly averagePlayers: Scalars['Float']['output'];
  /** A list of edges. */
  readonly edges?: Maybe<ReadonlyArray<ScenarioRecordsEdge>>;
  /** Max duration of all matching scenarios */
  readonly maxDuration: Scalars['Duration']['output'];
  /** Max number of kills of all matching scenarios */
  readonly maxKills: Scalars['Float']['output'];
  /** Max number of players of all matching scenarios */
  readonly maxPlayers: Scalars['Float']['output'];
  /** Median duration of all matching scenarios */
  readonly medianDuration: Scalars['Duration']['output'];
  /** Median number of kills of all matching scenarios */
  readonly medianKills: Scalars['Float']['output'];
  /** Median number of players of all matching scenarios */
  readonly medianPlayers: Scalars['Float']['output'];
  /** Min duration of all matching scenarios */
  readonly minDuration: Scalars['Duration']['output'];
  /** Min number of kills of all matching scenarios */
  readonly minKills: Scalars['Float']['output'];
  /** Min number of players of all matching scenarios */
  readonly minPlayers: Scalars['Float']['output'];
  /** A flattened list of the nodes. */
  readonly nodes?: Maybe<ReadonlyArray<ScenarioRecord>>;
  /** Information to aid in pagination. */
  readonly pageInfo: PageInfo;
  /** Identifies the total count of items in the connection. */
  readonly totalCount: Scalars['Int']['output'];
  /** Number of unique characters across all matching scenarios */
  readonly uniqueCharacters: Scalars['Int']['output'];
};

/** An edge in a connection. */
export type ScenarioRecordsEdge = {
  readonly __typename?: 'ScenarioRecordsEdge';
  /** A cursor for use in pagination. */
  readonly cursor: Scalars['String']['output'];
  /** The item at the end of the edge. */
  readonly node: ScenarioRecord;
};

export type ScenarioScoreboardEntry = {
  readonly __typename?: 'ScenarioScoreboardEntry';
  /** Character information */
  readonly character: Character;
  /** Damage contributing to kills of creatures */
  readonly creatureKillDamage: Scalars['UnsignedInt']['output'];
  /** Damage */
  readonly damage: Scalars['UnsignedInt']['output'];
  /** Damage Received */
  readonly damageReceived: Scalars['UnsignedInt']['output'];
  /** Death blows */
  readonly deathBlows: Scalars['UnsignedInt']['output'];
  /** Deaths */
  readonly deaths: Scalars['UnsignedInt']['output'];
  /** Guild at the time of the scenario */
  readonly guild?: Maybe<Guild>;
  /** Healing */
  readonly healing: Scalars['UnsignedInt']['output'];
  /** Healing of others */
  readonly healingOthers: Scalars['UnsignedInt']['output'];
  /** Healing Received */
  readonly healingReceived: Scalars['UnsignedInt']['output'];
  /** Healing of self */
  readonly healingSelf: Scalars['UnsignedInt']['output'];
  /** If the player has been in a guild premade (6 or more players of the same guild) during the scenario */
  readonly isGuildPremade: Scalars['Boolean']['output'];
  /** Damage contributing to kills */
  readonly killDamage: Scalars['UnsignedInt']['output'];
  /** Kills */
  readonly kills: Scalars['UnsignedInt']['output'];
  /** Solo Kills */
  readonly killsSolo: Scalars['UnsignedInt']['output'];
  /** Level at the time of the scenario */
  readonly level: Scalars['UnsignedByte']['output'];
  /** Medals earned during the scenario */
  readonly medals: Scalars['UnsignedInt']['output'];
  /** Objective Score */
  readonly objectiveScore: Scalars['UnsignedInt']['output'];
  /** The premade the player queued in, numbered from 1 and unique within the scenario across both teams; null if no one else in the scenario queued in the player's group */
  readonly premadeGroup?: Maybe<Scalars['UnsignedByte']['output']>;
  /** How many players in the scenario queued in the player's group, the player included: 1 if they queued alone, null if the scenario was recorded before premades were */
  readonly premadeSize?: Maybe<Scalars['UnsignedByte']['output']>;
  /** The warband the player queued in, numbered from 1 and unique within the scenario across both teams, when the warband's players in the scenario are in two or more of its groups; null otherwise */
  readonly premadeWarband?: Maybe<Scalars['UnsignedByte']['output']>;
  /** Damage Prevented */
  readonly protection: Scalars['UnsignedInt']['output'];
  /** Protection of others */
  readonly protectionOthers: Scalars['UnsignedInt']['output'];
  /** Protection Received */
  readonly protectionReceived: Scalars['UnsignedInt']['output'];
  /** Protection of self */
  readonly protectionSelf: Scalars['UnsignedInt']['output'];
  /** If true the player left the scenario before it ended */
  readonly quitter: Scalars['Boolean']['output'];
  /** Renown rank at the time of the scenario */
  readonly renownRank: Scalars['UnsignedByte']['output'];
  /** Resurrections */
  readonly resurrectionsDone: Scalars['UnsignedInt']['output'];
  /** The team of the player. Normally Order=0, Destruction=1. */
  readonly team: Scalars['UnsignedByte']['output'];
};

export type ScenarioScoreboardEntryFilterInput = {
  readonly and?: InputMaybe<ReadonlyArray<ScenarioScoreboardEntryFilterInput>>;
  /** Character Id */
  readonly characterId?: InputMaybe<IdOperationFilterInput>;
  /** Guild Id */
  readonly guildId?: InputMaybe<IdOperationFilterInput>;
  /** If there's at least 6 or more players from the same guild in the scenario */
  readonly isGuildPremade?: InputMaybe<BooleanOperationFilterInput>;
  /** If the entry is on the winning team */
  readonly isWinner?: InputMaybe<BooleanOperationFilterInput>;
  readonly or?: InputMaybe<ReadonlyArray<ScenarioScoreboardEntryFilterInput>>;
  /** How many players in the scenario queued in the player's group: 1 if alone, null if recorded before premades were */
  readonly premadeSize?: InputMaybe<UnsignedByteOperationFilterInput>;
};

export type ScenarioType =
  | 'CAPTURE_THE_FLAG'
  | 'CITY_SIEGE'
  | 'DAEMON_BALL'
  | 'DEATHMATCH'
  | 'DOMINATION'
  | 'DOMINATION_DRAGONS_BANE'
  | 'DOMINATION_EC'
  | 'DOMINATION_FORGE'
  | 'DOMINATION_KHAINE'
  | 'DOMINATION_PUSH'
  | 'DOMINATION_PUSH_CENTER'
  | 'DOMINATION_TWISTING_TOWER'
  | 'DOUBLE_DOMINATION'
  | 'DROP_BOMB'
  | 'DROP_PART'
  | 'FLAG_DOMINATION'
  | 'FLAG_DOMINATION_CREATURE_BOSS'
  | 'MONSTER_DEFEND'
  | 'MURDERBALL'
  | 'PICK_UP_GROUP_RANDOM'
  | 'RANDOM6V6'
  | 'REVERSE_DAEMON_BALL'
  | 'ROTATING_KING_OF_THE_HILL'
  | 'SCRIPTED';

/** A connection to a list of items. */
export type ScoreboardEntriesConnection = {
  readonly __typename?: 'ScoreboardEntriesConnection';
  /** A list of edges. */
  readonly edges?: Maybe<ReadonlyArray<ScoreboardEntriesEdge>>;
  /** A flattened list of the nodes. */
  readonly nodes?: Maybe<ReadonlyArray<SkirmishScoreboardEntry>>;
  /** Information to aid in pagination. */
  readonly pageInfo: PageInfo;
  /** Identifies the total count of items in the connection. */
  readonly totalCount: Scalars['Int']['output'];
};

/** An edge in a connection. */
export type ScoreboardEntriesEdge = {
  readonly __typename?: 'ScoreboardEntriesEdge';
  /** A cursor for use in pagination. */
  readonly cursor: Scalars['String']['output'];
  /** The item at the end of the edge. */
  readonly node: SkirmishScoreboardEntry;
};

/** A connection to a list of items. */
export type SearchConnection = {
  readonly __typename?: 'SearchConnection';
  /** A list of edges. */
  readonly edges?: Maybe<ReadonlyArray<SearchEdge>>;
  /** A flattened list of the nodes. */
  readonly nodes?: Maybe<ReadonlyArray<SearchContent>>;
  /** Information to aid in pagination. */
  readonly pageInfo: PageInfo;
  /** Identifies the total count of items in the connection. */
  readonly totalCount: Scalars['Int']['output'];
};

export type SearchContent = {
  /** Id of the content */
  readonly id: Scalars['ID']['output'];
  readonly name?: Maybe<Scalars['String']['output']>;
};

/** An edge in a connection. */
export type SearchEdge = {
  readonly __typename?: 'SearchEdge';
  /** A cursor for use in pagination. */
  readonly cursor: Scalars['String']['output'];
  /** The item at the end of the edge. */
  readonly node: SearchContent;
};

export type Skirmish = {
  readonly __typename?: 'Skirmish';
  /** UTC Timestamp of Skirmish end */
  readonly endTime: Scalars['DateTime']['output'];
  /** Heatmap of kills that happened during this skirmish primary zone */
  readonly heatmap: ReadonlyArray<KillsHeatmapPoint>;
  /** Skirmish Id */
  readonly id: Scalars['ID']['output'];
  /** Scenario instance, null if not in a scenario */
  readonly instance?: Maybe<ScenarioRecord>;
  /** Damage leading to player kills in this skirmish */
  readonly killDamage: ReadonlyArray<SkirmishKillDamage>;
  /** Damage leading to player kills in this skirmish from a specific character */
  readonly killDamageByCharacter: ReadonlyArray<SkirmishKillDamage>;
  /** Kills that happened during this skirmish */
  readonly kills?: Maybe<KillsConnection>;
  /** Total number of kills that happened during this skirmish */
  readonly numberOfKills: Scalars['Int']['output'];
  /** Total number of kills that happened during this skirmish for Destruction */
  readonly numberOfKillsDestruction: Scalars['Int']['output'];
  /** Total number of kills that happened during this skirmish for Order */
  readonly numberOfKillsOrder: Scalars['Int']['output'];
  /** Total number of players that participated in this skirmish */
  readonly numberOfPlayers: Scalars['Int']['output'];
  /** Total number of destruction players that participated in this skirmish */
  readonly numberOfPlayersDestruction: Scalars['Int']['output'];
  /** Total number of order players that participated in this skirmish */
  readonly numberOfPlayersOrder: Scalars['Int']['output'];
  /** Primary Zone Info */
  readonly primaryZone?: Maybe<Zone>;
  /** Primary Zone Area Info */
  readonly primaryZoneArea?: Maybe<ZoneArea>;
  /** Scenario, null if not in a scenario */
  readonly scenario?: Maybe<Scenario>;
  /** Scoreboard entries */
  readonly scoreboardEntries?: Maybe<ScoreboardEntriesConnection>;
  /** UTC Timestamp of Skirmish start */
  readonly startTime: Scalars['DateTime']['output'];
  /** Top guilds by kills */
  readonly topGuildsByKills: ReadonlyArray<SkirmishTopGuild>;
  /** Top guilds by players */
  readonly topGuildsByPlayers: ReadonlyArray<SkirmishTopGuild>;
};


export type SkirmishKillDamageByCharacterArgs = {
  id: Scalars['ID']['input'];
};


export type SkirmishKillsArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
};


export type SkirmishScoreboardEntriesArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
  order?: InputMaybe<ReadonlyArray<SkirmishScoreboardEntrySortInput>>;
};

export type SkirmishFilterInput = {
  readonly and?: InputMaybe<ReadonlyArray<SkirmishFilterInput>>;
  /** End time */
  readonly endTime?: InputMaybe<DateTimeOperationFilterInput>;
  /** Scenario instance */
  readonly instanceId?: InputMaybe<IdOperationFilterInput>;
  /** Total number of kills */
  readonly numberOfKills?: InputMaybe<IntOperationFilterInput>;
  /** Total number of kills for destruction */
  readonly numberOfKillsDestruction?: InputMaybe<IntOperationFilterInput>;
  /** Total number of kills for order */
  readonly numberOfKillsOrder?: InputMaybe<IntOperationFilterInput>;
  /** Total number of players */
  readonly numberOfPlayers?: InputMaybe<IntOperationFilterInput>;
  /** Total number of players destruction */
  readonly numberOfPlayersDestruction?: InputMaybe<IntOperationFilterInput>;
  /** Total number of players order */
  readonly numberOfPlayersOrder?: InputMaybe<IntOperationFilterInput>;
  readonly or?: InputMaybe<ReadonlyArray<SkirmishFilterInput>>;
  /** Primary Area */
  readonly primaryAreaId?: InputMaybe<IdOperationFilterInput>;
  /** Primary Zone */
  readonly primaryZoneId?: InputMaybe<IdOperationFilterInput>;
  /** Scenario Id */
  readonly scenarioId?: InputMaybe<IdOperationFilterInput>;
  /** Start time */
  readonly startTime?: InputMaybe<DateTimeOperationFilterInput>;
};

/** Damage dealt by a player in a skirmish */
export type SkirmishKillDamage = KillDamageSource & {
  readonly __typename?: 'SkirmishKillDamage';
  /** Ability information */
  readonly ability?: Maybe<AbilityInfo>;
  /** The character doing the damage */
  readonly attacker?: Maybe<Character>;
  /** Type of attacker */
  readonly attackerType: KillDamageAttackerType;
  /** Damage amount */
  readonly damageAmount: Scalars['UnsignedInt']['output'];
  /** Type of damage source */
  readonly damageType: KillDamageSourceType;
};

export type SkirmishScoreboardEntry = {
  readonly __typename?: 'SkirmishScoreboardEntry';
  /** If true the player left the scenario before it ended */
  readonly career: Career;
  /** Character information */
  readonly character: Character;
  /** Damage contributing to kills of creatures */
  readonly creatureKillDamage: Scalars['UnsignedInt']['output'];
  /** Damage */
  readonly damage: Scalars['UnsignedInt']['output'];
  /** Damage Received */
  readonly damageReceived: Scalars['UnsignedInt']['output'];
  /** Death blows */
  readonly deathBlows: Scalars['UnsignedInt']['output'];
  /** Deaths */
  readonly deaths: Scalars['UnsignedInt']['output'];
  /** Guild at the time of the scenario */
  readonly guild?: Maybe<Guild>;
  /** Healing */
  readonly healing: Scalars['UnsignedInt']['output'];
  /** Healing of others */
  readonly healingOthers: Scalars['UnsignedInt']['output'];
  /** Healing of self */
  readonly healingReceived: Scalars['UnsignedInt']['output'];
  /** Healing of self */
  readonly healingSelf: Scalars['UnsignedInt']['output'];
  /** Damage contributing to kills */
  readonly killDamage: Scalars['UnsignedInt']['output'];
  /** Kills */
  readonly kills: Scalars['UnsignedInt']['output'];
  /** Solo Kills */
  readonly killsSolo: Scalars['UnsignedInt']['output'];
  /** Level at the time of the scenario */
  readonly level: Scalars['UnsignedByte']['output'];
  /** Damage Prevented */
  readonly protection: Scalars['UnsignedInt']['output'];
  /** Protection of others */
  readonly protectionOthers: Scalars['UnsignedInt']['output'];
  /** Protection Received */
  readonly protectionReceived: Scalars['UnsignedInt']['output'];
  /** Protection of self */
  readonly protectionSelf: Scalars['UnsignedInt']['output'];
  /** The realm of the player */
  readonly realm: Realm;
  /** Renown rank at the time of the scenario */
  readonly renownRank: Scalars['UnsignedByte']['output'];
  /** Resurrections */
  readonly resurrectionsDone: Scalars['UnsignedInt']['output'];
};

export type SkirmishScoreboardEntrySortInput = {
  readonly creatureKillDamage?: InputMaybe<SortEnumType>;
  readonly damage?: InputMaybe<SortEnumType>;
  readonly deathBlows?: InputMaybe<SortEnumType>;
  readonly deaths?: InputMaybe<SortEnumType>;
  readonly healing?: InputMaybe<SortEnumType>;
  readonly killDamage?: InputMaybe<SortEnumType>;
  readonly kills?: InputMaybe<SortEnumType>;
  readonly level?: InputMaybe<SortEnumType>;
  readonly protection?: InputMaybe<SortEnumType>;
  readonly renownRank?: InputMaybe<SortEnumType>;
};

export type SkirmishTopGuild = {
  readonly __typename?: 'SkirmishTopGuild';
  /** Value */
  readonly count: Scalars['Int']['output'];
  /** Guild information */
  readonly guild: Guild;
};

/** A connection to a list of items. */
export type SkirmishesConnection = {
  readonly __typename?: 'SkirmishesConnection';
  /** A list of edges. */
  readonly edges?: Maybe<ReadonlyArray<SkirmishesEdge>>;
  /** A flattened list of the nodes. */
  readonly nodes?: Maybe<ReadonlyArray<Skirmish>>;
  /** Information to aid in pagination. */
  readonly pageInfo: PageInfo;
  /** Identifies the total count of items in the connection. */
  readonly totalCount: Scalars['Int']['output'];
};

/** An edge in a connection. */
export type SkirmishesEdge = {
  readonly __typename?: 'SkirmishesEdge';
  /** A cursor for use in pagination. */
  readonly cursor: Scalars['String']['output'];
  /** The item at the end of the edge. */
  readonly node: Skirmish;
};

/** A connection to a list of items. */
export type SoldByVendorsConnection = {
  readonly __typename?: 'SoldByVendorsConnection';
  /** A list of edges. */
  readonly edges?: Maybe<ReadonlyArray<SoldByVendorsEdge>>;
  /** A flattened list of the nodes. */
  readonly nodes?: Maybe<ReadonlyArray<VendorItem>>;
  /** Information to aid in pagination. */
  readonly pageInfo: PageInfo;
  /** Identifies the total count of items in the connection. */
  readonly totalCount: Scalars['Int']['output'];
};

/** An edge in a connection. */
export type SoldByVendorsEdge = {
  readonly __typename?: 'SoldByVendorsEdge';
  /** A cursor for use in pagination. */
  readonly cursor: Scalars['String']['output'];
  /** The item at the end of the edge. */
  readonly node: VendorItem;
};

export type SortEnumType =
  | 'ASC'
  | 'DESC';

export type Stat =
  | 'ACTION_POINT_COST'
  | 'ACTION_POINT_REGEN'
  | 'AGGRO_RADIUS'
  | 'AGILITY'
  | 'APOTHECARY'
  | 'ARMOR'
  | 'ARMOR_PENETRATION'
  | 'ARMOR_PENETRATION_REDUCTION'
  | 'AUTO_ATTACK_DAMAGE'
  | 'AUTO_ATTACK_SPEED'
  | 'BALLISTIC_SKILL'
  | 'BLOCK'
  | 'BLOCK_STRIKETHROUGH'
  | 'BUILD_TIME'
  | 'BUTCHERING'
  | 'COOLDOWN'
  | 'CORPOREAL_RESISTANCE'
  | 'CRITICAL_DAMAGE'
  | 'CRITICAL_DAMAGE_TAKEN_REDUCTION'
  | 'CRITICAL_HIT_RATE'
  | 'CRITICAL_HIT_RATE_REDUCTION'
  | 'CULTIVATION'
  | 'DAMAGE_ABSORB'
  | 'DISMOUNT_CHANCE'
  | 'DISRUPT'
  | 'DISRUPT_STRIKETHROUGH'
  | 'EFFECT_BUFF'
  | 'EFFECT_RESIST'
  | 'ELEMENTAL_RESISTANCE'
  | 'EVADE'
  | 'EVADE_STRIKETHROUGH'
  | 'FORTITUDE'
  | 'GOLD_LOOTED'
  | 'GRAVITY'
  | 'HATE_CAUSED'
  | 'HATE_RECEIVED'
  | 'HEALING_POWER'
  | 'HEALTH_REGEN'
  | 'HEAL_CRIT_RATE'
  | 'INCOMING_DAMAGE'
  | 'INCOMING_DAMAGE_PERCENT'
  | 'INCOMING_HEAL_PERCENT'
  | 'INFLUENCE_RECEIVED'
  | 'INFLUENCE_WORTH'
  | 'INITIATIVE'
  | 'INTELLIGENCE'
  | 'INTERACT_TIME'
  | 'LEVITATION_HEIGHT'
  | 'LOOT_CHANCE'
  | 'MAGIC_CRIT_RATE'
  | 'MAGIC_POWER'
  | 'MASTERY_1_BONUS'
  | 'MASTERY_2_BONUS'
  | 'MASTERY_3_BONUS'
  | 'MAX_ACTION_POINTS'
  | 'MELEE_CRIT_RATE'
  | 'MELEE_POWER'
  | 'MINIMUM_RANGE'
  | 'MONETARY_WORTH'
  | 'MORALE_REGEN'
  | 'OFFHAND_DAMAGE'
  | 'OFFHAND_PROC_CHANCE'
  | 'OUTGOING_DAMAGE'
  | 'OUTGOING_DAMAGE_PERCENT'
  | 'OUTGOING_HEAL_PERCENT'
  | 'PARRY'
  | 'PARRY_STRIKETHROUGH'
  | 'RADIUS'
  | 'RANGE'
  | 'RANGED_CRIT_RATE'
  | 'RANGED_POWER'
  | 'RENOWN_RECEIVED'
  | 'RENOWN_WORTH'
  | 'SALVAGING'
  | 'SCAVENGING'
  | 'SETBACK_CHANCE'
  | 'SETBACK_VALUE'
  | 'SPECIALIZATION'
  | 'SPIRIT_RESISTANCE'
  | 'STEALTH'
  | 'STEALTH_DETECTION'
  | 'STRENGTH'
  | 'TALISMAN_MAKING'
  | 'TARGET_DURATION'
  | 'TOUGHNESS'
  | 'VELOCITY'
  | 'WEAPON_SKILL'
  | 'WILLPOWER'
  | 'WOUNDS'
  | 'XP_RECEIVED'
  | 'XP_WORTH';

export type StringOperationFilterInput = {
  readonly and?: InputMaybe<ReadonlyArray<StringOperationFilterInput>>;
  readonly contains?: InputMaybe<Scalars['String']['input']>;
  readonly endsWith?: InputMaybe<Scalars['String']['input']>;
  readonly eq?: InputMaybe<Scalars['String']['input']>;
  readonly in?: InputMaybe<ReadonlyArray<InputMaybe<Scalars['String']['input']>>>;
  readonly ncontains?: InputMaybe<Scalars['String']['input']>;
  readonly nendsWith?: InputMaybe<Scalars['String']['input']>;
  readonly neq?: InputMaybe<Scalars['String']['input']>;
  readonly nin?: InputMaybe<ReadonlyArray<InputMaybe<Scalars['String']['input']>>>;
  readonly nstartsWith?: InputMaybe<Scalars['String']['input']>;
  readonly or?: InputMaybe<ReadonlyArray<StringOperationFilterInput>>;
  readonly startsWith?: InputMaybe<Scalars['String']['input']>;
};

/** A text drawn on a zone's map; its name is the text */
export type TextMapPoint = Location & MapPoint & {
  readonly __typename?: 'TextMapPoint';
  /** Side of the point the text is drawn from */
  readonly anchor: MapTextAnchor;
  /** Blue of the text's colour */
  readonly colorB: Scalars['UnsignedByte']['output'];
  /** Green of the text's colour */
  readonly colorG: Scalars['UnsignedByte']['output'];
  /** Red of the text's colour */
  readonly colorR: Scalars['UnsignedByte']['output'];
  /** Font of the text, e.g. font_default_text_giant */
  readonly font: Scalars['String']['output'];
  /** Unique identifier of the map point */
  readonly id: Scalars['ID']['output'];
  /** Place of the point in its zone's mappoints.xml; the client numbers the pins in this order */
  readonly index: Scalars['UnsignedShort']['output'];
  /** Internal name of the point */
  readonly name: Scalars['String']['output'];
  /** Number of the point in its zone (its id in mappoints.xml) */
  readonly number: Scalars['UnsignedShort']['output'];
  /** Where the point is; its zone is not always the zone whose map lists it */
  readonly position: Position;
};

export type TomeHelpType =
  | 'ADVANCED_HELP'
  | 'BEGINNER_HELP'
  | 'GAMEPLAY_HELP'
  | 'NONE'
  | 'UI_HELP';

export type TomeHelpTypeOperationFilterInput = {
  readonly eq?: InputMaybe<TomeHelpType>;
  readonly in?: InputMaybe<ReadonlyArray<TomeHelpType>>;
  readonly neq?: InputMaybe<TomeHelpType>;
  readonly nin?: InputMaybe<ReadonlyArray<TomeHelpType>>;
};

/** A connection to a list of items. */
export type TomeOfKnowledgeAchievementEntriesConnection = {
  readonly __typename?: 'TomeOfKnowledgeAchievementEntriesConnection';
  /** A list of edges. */
  readonly edges?: Maybe<ReadonlyArray<TomeOfKnowledgeAchievementEntriesEdge>>;
  /** A flattened list of the nodes. */
  readonly nodes?: Maybe<ReadonlyArray<TomeOfKnowledgeAchievementEntry>>;
  /** Information to aid in pagination. */
  readonly pageInfo: PageInfo;
  /** Identifies the total count of items in the connection. */
  readonly totalCount: Scalars['Int']['output'];
};

/** An edge in a connection. */
export type TomeOfKnowledgeAchievementEntriesEdge = {
  readonly __typename?: 'TomeOfKnowledgeAchievementEntriesEdge';
  /** A cursor for use in pagination. */
  readonly cursor: Scalars['String']['output'];
  /** The item at the end of the edge. */
  readonly node: TomeOfKnowledgeAchievementEntry;
};

export type TomeOfKnowledgeAchievementEntry = {
  readonly __typename?: 'TomeOfKnowledgeAchievementEntry';
  readonly description: Scalars['String']['output'];
  readonly id: Scalars['ID']['output'];
  readonly name: Scalars['String']['output'];
  readonly rewards: ReadonlyArray<TomeOfKnowledgeAchievementReward>;
  readonly subType: TomeOfKnowledgeAchievementSubType;
};

export type TomeOfKnowledgeAchievementEntryFilterInput = {
  readonly and?: InputMaybe<ReadonlyArray<TomeOfKnowledgeAchievementEntryFilterInput>>;
  /** Name */
  readonly description?: InputMaybe<StringOperationFilterInput>;
  readonly or?: InputMaybe<ReadonlyArray<TomeOfKnowledgeAchievementEntryFilterInput>>;
  /** SubType */
  readonly tomeAchievementSubTypeId?: InputMaybe<UnsignedIntOperationFilterInput>;
};

export type TomeOfKnowledgeAchievementReward = {
  readonly id: Scalars['ID']['output'];
};

export type TomeOfKnowledgeAchievementRewardActionCounter = TomeOfKnowledgeAchievementReward & {
  readonly __typename?: 'TomeOfKnowledgeAchievementRewardActionCounter';
  /** Ability Info */
  readonly ability: AbilityInfo;
  readonly id: Scalars['ID']['output'];
};

export type TomeOfKnowledgeAchievementRewardItem = TomeOfKnowledgeAchievementReward & {
  readonly __typename?: 'TomeOfKnowledgeAchievementRewardItem';
  /** Item is automatically added to player inventory */
  readonly autoCreate: Scalars['Boolean']['output'];
  readonly id: Scalars['ID']['output'];
  /** Item info */
  readonly item: Item;
};

export type TomeOfKnowledgeAchievementRewardTitle = TomeOfKnowledgeAchievementReward & {
  readonly __typename?: 'TomeOfKnowledgeAchievementRewardTitle';
  readonly id: Scalars['ID']['output'];
  /** Tome of Knowledge entry */
  readonly title: TomeOfKnowledgeEntry;
};

export type TomeOfKnowledgeAchievementSubType = {
  readonly __typename?: 'TomeOfKnowledgeAchievementSubType';
  readonly description: Scalars['String']['output'];
  readonly entries: ReadonlyArray<TomeOfKnowledgeAchievementEntry>;
  readonly id: Scalars['ID']['output'];
  readonly name: Scalars['String']['output'];
  readonly type: TomeOfKnowledgeAchievementType;
};

export type TomeOfKnowledgeAchievementType = {
  readonly __typename?: 'TomeOfKnowledgeAchievementType';
  readonly id: Scalars['ID']['output'];
  readonly name: Scalars['String']['output'];
  readonly subTypes: ReadonlyArray<TomeOfKnowledgeAchievementSubType>;
};

/** A connection to a list of items. */
export type TomeOfKnowledgeEntriesConnection = {
  readonly __typename?: 'TomeOfKnowledgeEntriesConnection';
  /** A list of edges. */
  readonly edges?: Maybe<ReadonlyArray<TomeOfKnowledgeEntriesEdge>>;
  /** A flattened list of the nodes. */
  readonly nodes?: Maybe<ReadonlyArray<TomeOfKnowledgeEntry>>;
  /** Information to aid in pagination. */
  readonly pageInfo: PageInfo;
  /** Identifies the total count of items in the connection. */
  readonly totalCount: Scalars['Int']['output'];
};

/** An edge in a connection. */
export type TomeOfKnowledgeEntriesEdge = {
  readonly __typename?: 'TomeOfKnowledgeEntriesEdge';
  /** A cursor for use in pagination. */
  readonly cursor: Scalars['String']['output'];
  /** The item at the end of the edge. */
  readonly node: TomeOfKnowledgeEntry;
};

export type TomeOfKnowledgeEntry = SearchContent & {
  readonly __typename?: 'TomeOfKnowledgeEntry';
  readonly description: Scalars['String']['output'];
  readonly id: Scalars['ID']['output'];
  readonly name: Scalars['String']['output'];
  readonly realm: Realm;
  readonly xp: Scalars['UnsignedInt']['output'];
};

export type TomeOfKnowledgeEntryFilterInput = {
  readonly and?: InputMaybe<ReadonlyArray<TomeOfKnowledgeEntryFilterInput>>;
  /** Description */
  readonly description?: InputMaybe<StringOperationFilterInput>;
  readonly or?: InputMaybe<ReadonlyArray<TomeOfKnowledgeEntryFilterInput>>;
  /** Realm */
  readonly realm?: InputMaybe<RealmsOperationFilterInput>;
  /** Tome of Knowledge section */
  readonly tomeSection?: InputMaybe<NullableOfTomeSectionOperationFilterInput>;
  /** Type */
  readonly type?: InputMaybe<TomeHelpTypeOperationFilterInput>;
  /** XP reward */
  readonly xp?: InputMaybe<UnsignedIntOperationFilterInput>;
};

/** Tome Of Knowledge sections */
export type TomeOfKnowledgeSection =
  | 'ACHIEVEMENTS'
  | 'BESTIARY'
  | 'GAME_FAQ'
  | 'GAME_MANUAL'
  | 'HELP'
  | 'HISTORY_AND_LORE'
  | 'LIVE_EVENT'
  | 'NOTEWORTHY_PERSONS'
  | 'OLD_WORLD_ARMORY'
  | 'PLAYER_TITLES'
  | 'TACTICS'
  | 'WARD'
  | 'WAR_JOURNAL'
  | 'ZONE_MAPS';

export type TradeSkill =
  | 'APOTHECARY'
  | 'BUTCHERING'
  | 'CULTIVATION'
  | 'NONE'
  | 'SALVAGING'
  | 'SCAVENGING'
  | 'TALISMAN_MAKING';

export type UnsignedByteOperationFilterInput = {
  readonly eq?: InputMaybe<Scalars['UnsignedByte']['input']>;
  readonly gt?: InputMaybe<Scalars['UnsignedByte']['input']>;
  readonly gte?: InputMaybe<Scalars['UnsignedByte']['input']>;
  readonly in?: InputMaybe<ReadonlyArray<InputMaybe<Scalars['UnsignedByte']['input']>>>;
  readonly lt?: InputMaybe<Scalars['UnsignedByte']['input']>;
  readonly lte?: InputMaybe<Scalars['UnsignedByte']['input']>;
  readonly neq?: InputMaybe<Scalars['UnsignedByte']['input']>;
  readonly ngt?: InputMaybe<Scalars['UnsignedByte']['input']>;
  readonly ngte?: InputMaybe<Scalars['UnsignedByte']['input']>;
  readonly nin?: InputMaybe<ReadonlyArray<InputMaybe<Scalars['UnsignedByte']['input']>>>;
  readonly nlt?: InputMaybe<Scalars['UnsignedByte']['input']>;
  readonly nlte?: InputMaybe<Scalars['UnsignedByte']['input']>;
};

export type UnsignedIntOperationFilterInput = {
  readonly eq?: InputMaybe<Scalars['UnsignedInt']['input']>;
  readonly gt?: InputMaybe<Scalars['UnsignedInt']['input']>;
  readonly gte?: InputMaybe<Scalars['UnsignedInt']['input']>;
  readonly in?: InputMaybe<ReadonlyArray<InputMaybe<Scalars['UnsignedInt']['input']>>>;
  readonly lt?: InputMaybe<Scalars['UnsignedInt']['input']>;
  readonly lte?: InputMaybe<Scalars['UnsignedInt']['input']>;
  readonly neq?: InputMaybe<Scalars['UnsignedInt']['input']>;
  readonly ngt?: InputMaybe<Scalars['UnsignedInt']['input']>;
  readonly ngte?: InputMaybe<Scalars['UnsignedInt']['input']>;
  readonly nin?: InputMaybe<ReadonlyArray<InputMaybe<Scalars['UnsignedInt']['input']>>>;
  readonly nlt?: InputMaybe<Scalars['UnsignedInt']['input']>;
  readonly nlte?: InputMaybe<Scalars['UnsignedInt']['input']>;
};

export type UnsignedIntOperationFilterInputType = {
  readonly eq?: InputMaybe<Scalars['UnsignedInt']['input']>;
  readonly gt?: InputMaybe<Scalars['UnsignedInt']['input']>;
  readonly gte?: InputMaybe<Scalars['UnsignedInt']['input']>;
  readonly in?: InputMaybe<ReadonlyArray<InputMaybe<Scalars['UnsignedInt']['input']>>>;
  readonly lt?: InputMaybe<Scalars['UnsignedInt']['input']>;
  readonly lte?: InputMaybe<Scalars['UnsignedInt']['input']>;
  readonly neq?: InputMaybe<Scalars['UnsignedInt']['input']>;
  readonly ngt?: InputMaybe<Scalars['UnsignedInt']['input']>;
  readonly ngte?: InputMaybe<Scalars['UnsignedInt']['input']>;
  readonly nin?: InputMaybe<ReadonlyArray<InputMaybe<Scalars['UnsignedInt']['input']>>>;
  readonly nlt?: InputMaybe<Scalars['UnsignedInt']['input']>;
  readonly nlte?: InputMaybe<Scalars['UnsignedInt']['input']>;
};

export type UnsignedLongOperationFilterInputType = {
  readonly eq?: InputMaybe<Scalars['UnsignedLong']['input']>;
  readonly gt?: InputMaybe<Scalars['UnsignedLong']['input']>;
  readonly gte?: InputMaybe<Scalars['UnsignedLong']['input']>;
  readonly in?: InputMaybe<ReadonlyArray<InputMaybe<Scalars['UnsignedLong']['input']>>>;
  readonly lt?: InputMaybe<Scalars['UnsignedLong']['input']>;
  readonly lte?: InputMaybe<Scalars['UnsignedLong']['input']>;
  readonly neq?: InputMaybe<Scalars['UnsignedLong']['input']>;
  readonly ngt?: InputMaybe<Scalars['UnsignedLong']['input']>;
  readonly ngte?: InputMaybe<Scalars['UnsignedLong']['input']>;
  readonly nin?: InputMaybe<ReadonlyArray<InputMaybe<Scalars['UnsignedLong']['input']>>>;
  readonly nlt?: InputMaybe<Scalars['UnsignedLong']['input']>;
  readonly nlte?: InputMaybe<Scalars['UnsignedLong']['input']>;
};

export type UnsignedShortOperationFilterInput = {
  readonly eq?: InputMaybe<Scalars['UnsignedShort']['input']>;
  readonly gt?: InputMaybe<Scalars['UnsignedShort']['input']>;
  readonly gte?: InputMaybe<Scalars['UnsignedShort']['input']>;
  readonly in?: InputMaybe<ReadonlyArray<InputMaybe<Scalars['UnsignedShort']['input']>>>;
  readonly lt?: InputMaybe<Scalars['UnsignedShort']['input']>;
  readonly lte?: InputMaybe<Scalars['UnsignedShort']['input']>;
  readonly neq?: InputMaybe<Scalars['UnsignedShort']['input']>;
  readonly ngt?: InputMaybe<Scalars['UnsignedShort']['input']>;
  readonly ngte?: InputMaybe<Scalars['UnsignedShort']['input']>;
  readonly nin?: InputMaybe<ReadonlyArray<InputMaybe<Scalars['UnsignedShort']['input']>>>;
  readonly nlt?: InputMaybe<Scalars['UnsignedShort']['input']>;
  readonly nlte?: InputMaybe<Scalars['UnsignedShort']['input']>;
};

export type UnsignedShortOperationFilterInputType = {
  readonly eq?: InputMaybe<Scalars['UnsignedShort']['input']>;
  readonly gt?: InputMaybe<Scalars['UnsignedShort']['input']>;
  readonly gte?: InputMaybe<Scalars['UnsignedShort']['input']>;
  readonly in?: InputMaybe<ReadonlyArray<InputMaybe<Scalars['UnsignedShort']['input']>>>;
  readonly lt?: InputMaybe<Scalars['UnsignedShort']['input']>;
  readonly lte?: InputMaybe<Scalars['UnsignedShort']['input']>;
  readonly neq?: InputMaybe<Scalars['UnsignedShort']['input']>;
  readonly ngt?: InputMaybe<Scalars['UnsignedShort']['input']>;
  readonly ngte?: InputMaybe<Scalars['UnsignedShort']['input']>;
  readonly nin?: InputMaybe<ReadonlyArray<InputMaybe<Scalars['UnsignedShort']['input']>>>;
  readonly nlt?: InputMaybe<Scalars['UnsignedShort']['input']>;
  readonly nlte?: InputMaybe<Scalars['UnsignedShort']['input']>;
};

/** A connection to a list of items. */
export type UsedToPurchaseConnection = {
  readonly __typename?: 'UsedToPurchaseConnection';
  /** A list of edges. */
  readonly edges?: Maybe<ReadonlyArray<UsedToPurchaseEdge>>;
  /** A flattened list of the nodes. */
  readonly nodes?: Maybe<ReadonlyArray<VendorItem>>;
  /** Information to aid in pagination. */
  readonly pageInfo: PageInfo;
  /** Identifies the total count of items in the connection. */
  readonly totalCount: Scalars['Int']['output'];
};

/** An edge in a connection. */
export type UsedToPurchaseEdge = {
  readonly __typename?: 'UsedToPurchaseEdge';
  /** A cursor for use in pagination. */
  readonly cursor: Scalars['String']['output'];
  /** The item at the end of the edge. */
  readonly node: VendorItem;
};

export type VendorItem = {
  readonly __typename?: 'VendorItem';
  readonly count: Scalars['UnsignedShort']['output'];
  readonly creatures: ReadonlyArray<Creature>;
  readonly item: Item;
  /** Cost in copper coins */
  readonly price: Scalars['UnsignedInt']['output'];
  readonly requiredItems: ReadonlyArray<VendorItemRequiredItem>;
  readonly soldBy: ReadonlyArray<Creature>;
};

export type VendorItemRequiredItem = {
  readonly __typename?: 'VendorItemRequiredItem';
  /** Amount needed */
  readonly count: Scalars['UnsignedShort']['output'];
  readonly item: Item;
};

/** A connection to a list of items. */
export type VendorItemsConnection = {
  readonly __typename?: 'VendorItemsConnection';
  /** A list of edges. */
  readonly edges?: Maybe<ReadonlyArray<VendorItemsEdge>>;
  /** A flattened list of the nodes. */
  readonly nodes?: Maybe<ReadonlyArray<VendorItem>>;
  /** Information to aid in pagination. */
  readonly pageInfo: PageInfo;
  /** Identifies the total count of items in the connection. */
  readonly totalCount: Scalars['Int']['output'];
};

/** An edge in a connection. */
export type VendorItemsEdge = {
  readonly __typename?: 'VendorItemsEdge';
  /** A cursor for use in pagination. */
  readonly cursor: Scalars['String']['output'];
  /** The item at the end of the edge. */
  readonly node: VendorItem;
};

/** Holds information about one attacker in a kill */
export type Victim = {
  readonly __typename?: 'Victim';
  /** Character information */
  readonly character: Character;
  /** Guild at the time of the kill */
  readonly guild?: Maybe<Guild>;
  /** Level at the time of the kill */
  readonly level: Scalars['UnsignedByte']['output'];
  /** Renown rank at the time of the kill */
  readonly renownRank: Scalars['UnsignedByte']['output'];
};

/** Activities in a War Journal entry */
export type WarJournalActivity = {
  readonly __typename?: 'WarJournalActivity';
  readonly activityType: Scalars['String']['output'];
  readonly id: Scalars['ID']['output'];
  /** Name of the activity */
  readonly name: Scalars['String']['output'];
  readonly tasks: ReadonlyArray<WarJournalActivityTask>;
  readonly text: Scalars['String']['output'];
  readonly zone?: Maybe<Zone>;
};

/** Tasks in a War Journal activity */
export type WarJournalActivityTask = {
  readonly __typename?: 'WarJournalActivityTask';
  readonly name: Scalars['String']['output'];
  readonly text: Scalars['String']['output'];
};

/** Entries in the War Journal */
export type WarJournalEntry = SearchContent & {
  readonly __typename?: 'WarJournalEntry';
  readonly activities: ReadonlyArray<WarJournalActivity>;
  readonly area?: Maybe<ZoneArea>;
  readonly id: Scalars['ID']['output'];
  /** Rewards for reaching the chapter's influence tiers. At each tier the player picks one of the rewards their career can use */
  readonly influenceRewards: ReadonlyArray<ChapterInfluenceReward>;
  readonly isRvR: Scalars['Boolean']['output'];
  readonly locationText?: Maybe<Scalars['String']['output']>;
  readonly name: Scalars['String']['output'];
  readonly npcName?: Maybe<Scalars['String']['output']>;
  readonly shortTitle?: Maybe<Scalars['String']['output']>;
  readonly storyline: WarJournalStoryline;
  readonly text?: Maybe<Scalars['String']['output']>;
  readonly title?: Maybe<Scalars['String']['output']>;
  readonly zone?: Maybe<Zone>;
};


/** Entries in the War Journal */
export type WarJournalEntryInfluenceRewardsArgs = {
  career?: InputMaybe<Career>;
};

export type WarJournalEntryFilterInput = {
  readonly and?: InputMaybe<ReadonlyArray<WarJournalEntryFilterInput>>;
  readonly areaId?: InputMaybe<IdOperationFilterInput>;
  readonly isRvR?: InputMaybe<BooleanOperationFilterInput>;
  /** Name of the entry */
  readonly name?: InputMaybe<StringOperationFilterInput>;
  readonly or?: InputMaybe<ReadonlyArray<WarJournalEntryFilterInput>>;
  readonly storylineId?: InputMaybe<IdOperationFilterInput>;
  readonly zoneId?: InputMaybe<IdOperationFilterInput>;
};

/** Storylines in the War Journal */
export type WarJournalStoryline = SearchContent & {
  readonly __typename?: 'WarJournalStoryline';
  readonly entries: ReadonlyArray<WarJournalEntry>;
  readonly id: Scalars['ID']['output'];
  /** Name of the storyline */
  readonly name: Scalars['String']['output'];
  readonly summary: Scalars['String']['output'];
};

export type WarJournalStorylineFilterInput = {
  readonly and?: InputMaybe<ReadonlyArray<WarJournalStorylineFilterInput>>;
  /** Name of the storyline */
  readonly name?: InputMaybe<StringOperationFilterInput>;
  readonly or?: InputMaybe<ReadonlyArray<WarJournalStorylineFilterInput>>;
};

/** A war camp's pin on a zone's map */
export type WarcampMapPoint = Location & MapPoint & SearchContent & {
  readonly __typename?: 'WarcampMapPoint';
  /** If false, the pin stays where it falls on a round map, cut to the circle, instead of being moved to its edge */
  readonly allowGutter: Scalars['Boolean']['output'];
  /** Icon set of an objective's or keep's states */
  readonly iconSet?: Maybe<Scalars['UnsignedByte']['output']>;
  /** Unique identifier of the map point */
  readonly id: Scalars['ID']['output'];
  /** Place of the point in its zone's mappoints.xml; the client numbers the pins in this order */
  readonly index: Scalars['UnsignedShort']['output'];
  /** Live event the pin shows during only; null is always */
  readonly liveEvent?: Maybe<LiveEvent>;
  /** Icon (mapicons.xml); null is the pin type's default (mappointdefaults.csv) */
  readonly mapIcon?: Maybe<Scalars['UnsignedShort']['output']>;
  /** Internal name of the point */
  readonly name: Scalars['String']['output'];
  /** Number of the point in its zone (its id in mappoints.xml) */
  readonly number: Scalars['UnsignedShort']['output'];
  /** Where the point is; its zone is not always the zone whose map lists it */
  readonly position: Position;
  /** Race of the war camp; also gives its realm */
  readonly race?: Maybe<Faction>;
  /** Realm of the war camp */
  readonly realm?: Maybe<Realm>;
  /** Services shown on the tooltip */
  readonly services: ReadonlyArray<HubService>;
};

export type ZandriExpeditionEvent = Event & {
  readonly __typename?: 'ZandriExpeditionEvent';
  readonly endTime?: Maybe<Scalars['DateTime']['output']>;
  readonly name: Scalars['String']['output'];
  readonly startTime: Scalars['DateTime']['output'];
};

export type Zone = SearchContent & {
  readonly __typename?: 'Zone';
  /** The areas of the zone */
  readonly areas: ReadonlyArray<ZoneArea>;
  /** Creatures in the zone */
  readonly creatureSpawns: ReadonlyArray<CreatureSpawn>;
  /** The unique id of the zone */
  readonly id: Scalars['ID']['output'];
  /** Locations in the zone */
  readonly locations: ReadonlyArray<Location>;
  /** The points of the zone's map, in their order in its mappoints.xml; not the pins of a live event that isn't an enabled one, which never show */
  readonly mapPoints: ReadonlyArray<MapPoint>;
  /** The map setup of the zone */
  readonly mapSetup?: Maybe<MapSetup>;
  /** The name of the zone */
  readonly name: Scalars['String']['output'];
  /** War journal entries in the zone */
  readonly warJournalEntries: ReadonlyArray<WarJournalEntry>;
};

export type ZoneArea = {
  readonly __typename?: 'ZoneArea';
  /** Id of the zone area in the zone */
  readonly id: Scalars['ID']['output'];
  /** The map setup of the zone area */
  readonly mapSetup?: Maybe<MapSetup>;
  /** The name of the zone area */
  readonly name?: Maybe<Scalars['String']['output']>;
  /** Zone information */
  readonly zone: Zone;
};

/** A zone transition on a zone's map; its name is the text the map shows */
export type ZoneTransitionMapPoint = Location & MapPoint & {
  readonly __typename?: 'ZoneTransitionMapPoint';
  /** Unique identifier of the map point */
  readonly id: Scalars['ID']['output'];
  /** Place of the point in its zone's mappoints.xml; the client numbers the pins in this order */
  readonly index: Scalars['UnsignedShort']['output'];
  /** Internal name of the point */
  readonly name: Scalars['String']['output'];
  /** Where the point is; its zone is not always the zone whose map lists it */
  readonly position: Position;
  /** Zone the transition leads to */
  readonly toZone?: Maybe<Zone>;
};

export type ZoneType =
  | 'INSTANCE'
  | 'NORMAL'
  | 'SCENARIO';

export type GetCharacterQueryVariables = Exact<{
  id: Scalars['ID']['input'];
}>;


export type GetCharacterQuery = { readonly __typename?: 'Query', readonly character?: { readonly __typename?: 'Character', readonly id: string, readonly name: string, readonly level: any, readonly renownRank: any, readonly career: Career, readonly items: ReadonlyArray<{ readonly __typename?: 'CharacterItem', readonly equipSlot: EquipSlot, readonly item: { readonly __typename?: 'Item', readonly id: string, readonly name: string, readonly description: string, readonly type: ItemType, readonly slot: EquipSlot, readonly rarity: ItemRarity, readonly armor: any, readonly dps: any, readonly speed: any, readonly levelRequirement: any, readonly renownRankRequirement: any, readonly itemLevel: any, readonly uniqueEquipped: boolean, readonly twoHanded: boolean, readonly careerRestriction: ReadonlyArray<Career>, readonly raceRestriction: ReadonlyArray<Race>, readonly iconUrl: any, readonly talismanSlots: any, readonly stats: ReadonlyArray<{ readonly __typename?: 'ItemStat', readonly stat: Stat, readonly value: any, readonly percentage: boolean }>, readonly itemSet?: { readonly __typename?: 'ItemSet', readonly id: string, readonly name: string, readonly bonuses: ReadonlyArray<{ readonly __typename?: 'ItemSetBonus', readonly itemsRequired: any, readonly bonus:
              | { readonly __typename: 'Ability', readonly name?: string | null, readonly description?: string | null }
              | { readonly __typename: 'ItemStat', readonly stat: Stat, readonly value: any, readonly percentage: boolean }
             }> } | null, readonly abilities: ReadonlyArray<{ readonly __typename?: 'Ability', readonly name?: string | null }>, readonly buffs: ReadonlyArray<{ readonly __typename?: 'Ability', readonly name?: string | null }> }, readonly talismans: ReadonlyArray<{ readonly __typename?: 'Item', readonly id: string, readonly name: string, readonly description: string, readonly type: ItemType, readonly slot: EquipSlot, readonly rarity: ItemRarity, readonly armor: any, readonly dps: any, readonly speed: any, readonly levelRequirement: any, readonly renownRankRequirement: any, readonly itemLevel: any, readonly uniqueEquipped: boolean, readonly twoHanded: boolean, readonly careerRestriction: ReadonlyArray<Career>, readonly raceRestriction: ReadonlyArray<Race>, readonly iconUrl: any, readonly talismanSlots: any, readonly stats: ReadonlyArray<{ readonly __typename?: 'ItemStat', readonly stat: Stat, readonly value: any, readonly percentage: boolean }>, readonly itemSet?: { readonly __typename?: 'ItemSet', readonly id: string, readonly name: string, readonly bonuses: ReadonlyArray<{ readonly __typename?: 'ItemSetBonus', readonly itemsRequired: any, readonly bonus:
              | { readonly __typename: 'Ability', readonly name?: string | null, readonly description?: string | null }
              | { readonly __typename: 'ItemStat', readonly stat: Stat, readonly value: any, readonly percentage: boolean }
             }> } | null }> }> } | null };

export type GetCharactersQueryVariables = Exact<{
  name: Scalars['String']['input'];
}>;


export type GetCharactersQuery = { readonly __typename?: 'Query', readonly characters?: { readonly __typename?: 'CharactersConnection', readonly edges?: ReadonlyArray<{ readonly __typename?: 'CharactersEdge', readonly node: { readonly __typename?: 'Character', readonly id: string, readonly name: string, readonly career: Career, readonly level: any, readonly renownRank: any } }> | null } | null };

export type GetItemQueryVariables = Exact<{
  id: Scalars['ID']['input'];
}>;


export type GetItemQuery = { readonly __typename?: 'Query', readonly item?: { readonly __typename?: 'Item', readonly id: string, readonly name: string, readonly description: string, readonly type: ItemType, readonly slot: EquipSlot, readonly rarity: ItemRarity, readonly armor: any, readonly dps: any, readonly speed: any, readonly levelRequirement: any, readonly renownRankRequirement: any, readonly itemLevel: any, readonly uniqueEquipped: boolean, readonly twoHanded: boolean, readonly careerRestriction: ReadonlyArray<Career>, readonly raceRestriction: ReadonlyArray<Race>, readonly iconUrl: any, readonly talismanSlots: any, readonly stats: ReadonlyArray<{ readonly __typename?: 'ItemStat', readonly stat: Stat, readonly value: any, readonly percentage: boolean }>, readonly itemSet?: { readonly __typename?: 'ItemSet', readonly id: string, readonly name: string, readonly bonuses: ReadonlyArray<{ readonly __typename?: 'ItemSetBonus', readonly itemsRequired: any, readonly bonus:
          | { readonly __typename: 'Ability', readonly name?: string | null, readonly description?: string | null }
          | { readonly __typename: 'ItemStat', readonly stat: Stat, readonly value: any, readonly percentage: boolean }
         }> } | null, readonly abilities: ReadonlyArray<{ readonly __typename?: 'Ability', readonly name?: string | null, readonly description?: string | null }>, readonly buffs: ReadonlyArray<{ readonly __typename?: 'Ability', readonly name?: string | null, readonly description?: string | null }> } | null };

export type GetItemCostsQueryVariables = Exact<{
  ids: ReadonlyArray<Scalars['ID']['input']> | Scalars['ID']['input'];
  first: Scalars['Int']['input'];
}>;


export type GetItemCostsQuery = { readonly __typename?: 'Query', readonly items?: { readonly __typename?: 'ItemsConnection', readonly nodes?: ReadonlyArray<{ readonly __typename?: 'Item', readonly id: string, readonly soldByVendors?: { readonly __typename?: 'SoldByVendorsConnection', readonly totalCount: number, readonly nodes?: ReadonlyArray<{ readonly __typename?: 'VendorItem', readonly price: any, readonly count: any, readonly requiredItems: ReadonlyArray<{ readonly __typename?: 'VendorItemRequiredItem', readonly count: any, readonly item: { readonly __typename?: 'Item', readonly id: string, readonly name: string, readonly type: ItemType, readonly iconUrl: any } }>, readonly soldBy: ReadonlyArray<{ readonly __typename?: 'Creature', readonly id: string, readonly name: string, readonly realm?: Realm | null, readonly title?: CreatureTitle | null, readonly spawns: ReadonlyArray<{ readonly __typename?: 'CreatureSpawn', readonly zone: { readonly __typename?: 'Zone', readonly id: string, readonly name: string } }> }> }> | null } | null, readonly rewardedFromQuests?: { readonly __typename?: 'RewardedFromQuestsConnection', readonly totalCount: number, readonly nodes?: ReadonlyArray<{ readonly __typename?: 'Quest', readonly id: string, readonly name: string, readonly raceRestriction: ReadonlyArray<Race>, readonly careerRestriction: ReadonlyArray<Career>, readonly rewardsChoice: ReadonlyArray<{ readonly __typename?: 'QuestReward', readonly item: { readonly __typename?: 'Item', readonly id: string } }>, readonly rewardsGiven: ReadonlyArray<{ readonly __typename?: 'QuestReward', readonly item: { readonly __typename?: 'Item', readonly id: string } }>, readonly starterCreatures: ReadonlyArray<{ readonly __typename?: 'Creature', readonly realm?: Realm | null, readonly spawns: ReadonlyArray<{ readonly __typename?: 'CreatureSpawn', readonly zone: { readonly __typename?: 'Zone', readonly name: string } }> }> }> | null } | null, readonly rewardedFromChapters?: { readonly __typename?: 'RewardedFromChaptersConnection', readonly totalCount: number, readonly nodes?: ReadonlyArray<{ readonly __typename?: 'Chapter', readonly id: string, readonly name?: string | null }> | null } | null }> | null } | null };

export type GetPocketItemsQueryVariables = Exact<{
  first?: InputMaybe<Scalars['Int']['input']>;
  after?: InputMaybe<Scalars['String']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  hasStats?: InputMaybe<ReadonlyArray<Stat> | Stat>;
  usableByCareer?: InputMaybe<Career>;
  where?: InputMaybe<ItemFilterInput>;
}>;


export type GetPocketItemsQuery = { readonly __typename?: 'Query', readonly items?: { readonly __typename?: 'ItemsConnection', readonly totalCount: number, readonly pageInfo: { readonly __typename?: 'PageInfo', readonly hasNextPage: boolean, readonly hasPreviousPage: boolean, readonly startCursor?: string | null, readonly endCursor?: string | null }, readonly edges?: ReadonlyArray<{ readonly __typename?: 'ItemsEdge', readonly cursor: string, readonly node: { readonly __typename?: 'Item', readonly id: string, readonly name: string, readonly type: ItemType, readonly slot: EquipSlot, readonly rarity: ItemRarity, readonly armor: any, readonly dps: any, readonly speed: any, readonly levelRequirement: any, readonly renownRankRequirement: any, readonly itemLevel: any, readonly uniqueEquipped: boolean, readonly twoHanded: boolean, readonly careerRestriction: ReadonlyArray<Career>, readonly raceRestriction: ReadonlyArray<Race>, readonly iconUrl: any, readonly talismanSlots: any, readonly stats: ReadonlyArray<{ readonly __typename?: 'ItemStat', readonly stat: Stat, readonly value: any, readonly percentage: boolean }>, readonly itemSet?: { readonly __typename?: 'ItemSet', readonly id: string, readonly name: string } | null } }> | null, readonly nodes?: ReadonlyArray<{ readonly __typename?: 'Item', readonly id: string, readonly name: string, readonly type: ItemType, readonly slot: EquipSlot, readonly rarity: ItemRarity, readonly armor: any, readonly dps: any, readonly speed: any, readonly levelRequirement: any, readonly renownRankRequirement: any, readonly itemLevel: any, readonly uniqueEquipped: boolean, readonly twoHanded: boolean, readonly careerRestriction: ReadonlyArray<Career>, readonly raceRestriction: ReadonlyArray<Race>, readonly iconUrl: any, readonly talismanSlots: any, readonly stats: ReadonlyArray<{ readonly __typename?: 'ItemStat', readonly stat: Stat, readonly value: any, readonly percentage: boolean }>, readonly itemSet?: { readonly __typename?: 'ItemSet', readonly id: string, readonly name: string } | null }> | null } | null };

export type GetTalismansQueryVariables = Exact<{
  first?: InputMaybe<Scalars['Int']['input']>;
  after?: InputMaybe<Scalars['String']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  hasStats?: InputMaybe<ReadonlyArray<Stat> | Stat>;
  where?: InputMaybe<ItemFilterInput>;
}>;


export type GetTalismansQuery = { readonly __typename?: 'Query', readonly items?: { readonly __typename?: 'ItemsConnection', readonly totalCount: number, readonly pageInfo: { readonly __typename?: 'PageInfo', readonly hasNextPage: boolean, readonly hasPreviousPage: boolean, readonly startCursor?: string | null, readonly endCursor?: string | null }, readonly edges?: ReadonlyArray<{ readonly __typename?: 'ItemsEdge', readonly cursor: string, readonly node: { readonly __typename?: 'Item', readonly id: string, readonly name: string, readonly type: ItemType, readonly slot: EquipSlot, readonly rarity: ItemRarity, readonly armor: any, readonly dps: any, readonly speed: any, readonly levelRequirement: any, readonly renownRankRequirement: any, readonly itemLevel: any, readonly uniqueEquipped: boolean, readonly twoHanded: boolean, readonly careerRestriction: ReadonlyArray<Career>, readonly raceRestriction: ReadonlyArray<Race>, readonly iconUrl: any, readonly talismanSlots: any, readonly stats: ReadonlyArray<{ readonly __typename?: 'ItemStat', readonly stat: Stat, readonly value: any, readonly percentage: boolean }>, readonly itemSet?: { readonly __typename?: 'ItemSet', readonly id: string, readonly name: string } | null } }> | null, readonly nodes?: ReadonlyArray<{ readonly __typename?: 'Item', readonly id: string, readonly name: string, readonly type: ItemType, readonly slot: EquipSlot, readonly rarity: ItemRarity, readonly armor: any, readonly dps: any, readonly speed: any, readonly levelRequirement: any, readonly renownRankRequirement: any, readonly itemLevel: any, readonly uniqueEquipped: boolean, readonly twoHanded: boolean, readonly careerRestriction: ReadonlyArray<Career>, readonly raceRestriction: ReadonlyArray<Race>, readonly iconUrl: any, readonly talismanSlots: any, readonly stats: ReadonlyArray<{ readonly __typename?: 'ItemStat', readonly stat: Stat, readonly value: any, readonly percentage: boolean }>, readonly itemSet?: { readonly __typename?: 'ItemSet', readonly id: string, readonly name: string } | null }> | null } | null };


export const GetCharacterDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"GetCharacter"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"id"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"character"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"id"},"value":{"kind":"Variable","name":{"kind":"Name","value":"id"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"level"}},{"kind":"Field","name":{"kind":"Name","value":"renownRank"}},{"kind":"Field","name":{"kind":"Name","value":"career"}},{"kind":"Field","name":{"kind":"Name","value":"items"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"equipSlot"}},{"kind":"Field","name":{"kind":"Name","value":"item"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"description"}},{"kind":"Field","name":{"kind":"Name","value":"type"}},{"kind":"Field","name":{"kind":"Name","value":"slot"}},{"kind":"Field","name":{"kind":"Name","value":"rarity"}},{"kind":"Field","name":{"kind":"Name","value":"armor"}},{"kind":"Field","name":{"kind":"Name","value":"dps"}},{"kind":"Field","name":{"kind":"Name","value":"speed"}},{"kind":"Field","name":{"kind":"Name","value":"levelRequirement"}},{"kind":"Field","name":{"kind":"Name","value":"renownRankRequirement"}},{"kind":"Field","name":{"kind":"Name","value":"itemLevel"}},{"kind":"Field","name":{"kind":"Name","value":"uniqueEquipped"}},{"kind":"Field","name":{"kind":"Name","value":"twoHanded"}},{"kind":"Field","name":{"kind":"Name","value":"stats"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"stat"}},{"kind":"Field","name":{"kind":"Name","value":"value"}},{"kind":"Field","name":{"kind":"Name","value":"percentage"}}]}},{"kind":"Field","name":{"kind":"Name","value":"careerRestriction"}},{"kind":"Field","name":{"kind":"Name","value":"raceRestriction"}},{"kind":"Field","name":{"kind":"Name","value":"iconUrl"}},{"kind":"Field","name":{"kind":"Name","value":"talismanSlots"}},{"kind":"Field","name":{"kind":"Name","value":"itemSet"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"bonuses"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"itemsRequired"}},{"kind":"Field","name":{"kind":"Name","value":"bonus"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"__typename"}},{"kind":"InlineFragment","typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"ItemStat"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"stat"}},{"kind":"Field","name":{"kind":"Name","value":"value"}},{"kind":"Field","name":{"kind":"Name","value":"percentage"}}]}},{"kind":"InlineFragment","typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Ability"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"description"}}]}}]}}]}}]}},{"kind":"Field","name":{"kind":"Name","value":"abilities"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"name"}}]}},{"kind":"Field","name":{"kind":"Name","value":"buffs"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"name"}}]}}]}},{"kind":"Field","name":{"kind":"Name","value":"talismans"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"description"}},{"kind":"Field","name":{"kind":"Name","value":"type"}},{"kind":"Field","name":{"kind":"Name","value":"slot"}},{"kind":"Field","name":{"kind":"Name","value":"rarity"}},{"kind":"Field","name":{"kind":"Name","value":"armor"}},{"kind":"Field","name":{"kind":"Name","value":"dps"}},{"kind":"Field","name":{"kind":"Name","value":"speed"}},{"kind":"Field","name":{"kind":"Name","value":"levelRequirement"}},{"kind":"Field","name":{"kind":"Name","value":"renownRankRequirement"}},{"kind":"Field","name":{"kind":"Name","value":"itemLevel"}},{"kind":"Field","name":{"kind":"Name","value":"uniqueEquipped"}},{"kind":"Field","name":{"kind":"Name","value":"twoHanded"}},{"kind":"Field","name":{"kind":"Name","value":"stats"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"stat"}},{"kind":"Field","name":{"kind":"Name","value":"value"}},{"kind":"Field","name":{"kind":"Name","value":"percentage"}}]}},{"kind":"Field","name":{"kind":"Name","value":"careerRestriction"}},{"kind":"Field","name":{"kind":"Name","value":"raceRestriction"}},{"kind":"Field","name":{"kind":"Name","value":"iconUrl"}},{"kind":"Field","name":{"kind":"Name","value":"talismanSlots"}},{"kind":"Field","name":{"kind":"Name","value":"itemSet"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"bonuses"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"itemsRequired"}},{"kind":"Field","name":{"kind":"Name","value":"bonus"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"__typename"}},{"kind":"InlineFragment","typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"ItemStat"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"stat"}},{"kind":"Field","name":{"kind":"Name","value":"value"}},{"kind":"Field","name":{"kind":"Name","value":"percentage"}}]}},{"kind":"InlineFragment","typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Ability"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"description"}}]}}]}}]}}]}}]}}]}}]}}]}}]} as unknown as DocumentNode<GetCharacterQuery, GetCharacterQueryVariables>;
export const GetCharactersDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"GetCharacters"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"name"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"characters"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"where"},"value":{"kind":"ObjectValue","fields":[{"kind":"ObjectField","name":{"kind":"Name","value":"name"},"value":{"kind":"ObjectValue","fields":[{"kind":"ObjectField","name":{"kind":"Name","value":"eq"},"value":{"kind":"Variable","name":{"kind":"Name","value":"name"}}}]}}]}},{"kind":"Argument","name":{"kind":"Name","value":"first"},"value":{"kind":"IntValue","value":"10"}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"edges"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"node"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"career"}},{"kind":"Field","name":{"kind":"Name","value":"level"}},{"kind":"Field","name":{"kind":"Name","value":"renownRank"}}]}}]}}]}}]}}]} as unknown as DocumentNode<GetCharactersQuery, GetCharactersQueryVariables>;
export const GetItemDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"GetItem"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"id"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"item"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"id"},"value":{"kind":"Variable","name":{"kind":"Name","value":"id"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"description"}},{"kind":"Field","name":{"kind":"Name","value":"type"}},{"kind":"Field","name":{"kind":"Name","value":"slot"}},{"kind":"Field","name":{"kind":"Name","value":"rarity"}},{"kind":"Field","name":{"kind":"Name","value":"armor"}},{"kind":"Field","name":{"kind":"Name","value":"dps"}},{"kind":"Field","name":{"kind":"Name","value":"speed"}},{"kind":"Field","name":{"kind":"Name","value":"levelRequirement"}},{"kind":"Field","name":{"kind":"Name","value":"renownRankRequirement"}},{"kind":"Field","name":{"kind":"Name","value":"itemLevel"}},{"kind":"Field","name":{"kind":"Name","value":"uniqueEquipped"}},{"kind":"Field","name":{"kind":"Name","value":"twoHanded"}},{"kind":"Field","name":{"kind":"Name","value":"stats"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"stat"}},{"kind":"Field","name":{"kind":"Name","value":"value"}},{"kind":"Field","name":{"kind":"Name","value":"percentage"}}]}},{"kind":"Field","name":{"kind":"Name","value":"careerRestriction"}},{"kind":"Field","name":{"kind":"Name","value":"raceRestriction"}},{"kind":"Field","name":{"kind":"Name","value":"iconUrl"}},{"kind":"Field","name":{"kind":"Name","value":"talismanSlots"}},{"kind":"Field","name":{"kind":"Name","value":"itemSet"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"bonuses"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"itemsRequired"}},{"kind":"Field","name":{"kind":"Name","value":"bonus"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"__typename"}},{"kind":"InlineFragment","typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"ItemStat"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"stat"}},{"kind":"Field","name":{"kind":"Name","value":"value"}},{"kind":"Field","name":{"kind":"Name","value":"percentage"}}]}},{"kind":"InlineFragment","typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Ability"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"description"}}]}}]}}]}}]}},{"kind":"Field","name":{"kind":"Name","value":"abilities"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"description"}}]}},{"kind":"Field","name":{"kind":"Name","value":"buffs"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"description"}}]}}]}}]}}]} as unknown as DocumentNode<GetItemQuery, GetItemQueryVariables>;
export const GetItemCostsDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"GetItemCosts"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"ids"}},"type":{"kind":"NonNullType","type":{"kind":"ListType","type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"first"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"Int"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"items"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"where"},"value":{"kind":"ObjectValue","fields":[{"kind":"ObjectField","name":{"kind":"Name","value":"id"},"value":{"kind":"ObjectValue","fields":[{"kind":"ObjectField","name":{"kind":"Name","value":"in"},"value":{"kind":"Variable","name":{"kind":"Name","value":"ids"}}}]}}]}},{"kind":"Argument","name":{"kind":"Name","value":"first"},"value":{"kind":"Variable","name":{"kind":"Name","value":"first"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"nodes"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"soldByVendors"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"first"},"value":{"kind":"IntValue","value":"6"}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"totalCount"}},{"kind":"Field","name":{"kind":"Name","value":"nodes"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"price"}},{"kind":"Field","name":{"kind":"Name","value":"count"}},{"kind":"Field","name":{"kind":"Name","value":"requiredItems"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"count"}},{"kind":"Field","name":{"kind":"Name","value":"item"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"type"}},{"kind":"Field","name":{"kind":"Name","value":"iconUrl"}}]}}]}},{"kind":"Field","name":{"kind":"Name","value":"soldBy"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"realm"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"spawns"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"zone"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}}]}}]}}]}}]}}]}},{"kind":"Field","name":{"kind":"Name","value":"rewardedFromQuests"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"first"},"value":{"kind":"IntValue","value":"4"}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"totalCount"}},{"kind":"Field","name":{"kind":"Name","value":"nodes"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"raceRestriction"}},{"kind":"Field","name":{"kind":"Name","value":"careerRestriction"}},{"kind":"Field","name":{"kind":"Name","value":"rewardsChoice"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"item"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}}]}}]}},{"kind":"Field","name":{"kind":"Name","value":"rewardsGiven"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"item"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}}]}}]}},{"kind":"Field","name":{"kind":"Name","value":"starterCreatures"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"realm"}},{"kind":"Field","name":{"kind":"Name","value":"spawns"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"zone"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"name"}}]}}]}}]}}]}}]}},{"kind":"Field","name":{"kind":"Name","value":"rewardedFromChapters"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"first"},"value":{"kind":"IntValue","value":"4"}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"totalCount"}},{"kind":"Field","name":{"kind":"Name","value":"nodes"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}}]}}]}}]}}]}}]}}]} as unknown as DocumentNode<GetItemCostsQuery, GetItemCostsQueryVariables>;
export const GetPocketItemsDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"GetPocketItems"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"first"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"Int"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"after"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"last"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"Int"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"before"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"hasStats"}},"type":{"kind":"ListType","type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"Stat"}}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"usableByCareer"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"Career"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"where"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"ItemFilterInput"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"items"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"where"},"value":{"kind":"Variable","name":{"kind":"Name","value":"where"}}},{"kind":"Argument","name":{"kind":"Name","value":"hasStats"},"value":{"kind":"Variable","name":{"kind":"Name","value":"hasStats"}}},{"kind":"Argument","name":{"kind":"Name","value":"usableByCareer"},"value":{"kind":"Variable","name":{"kind":"Name","value":"usableByCareer"}}},{"kind":"Argument","name":{"kind":"Name","value":"first"},"value":{"kind":"Variable","name":{"kind":"Name","value":"first"}}},{"kind":"Argument","name":{"kind":"Name","value":"after"},"value":{"kind":"Variable","name":{"kind":"Name","value":"after"}}},{"kind":"Argument","name":{"kind":"Name","value":"last"},"value":{"kind":"Variable","name":{"kind":"Name","value":"last"}}},{"kind":"Argument","name":{"kind":"Name","value":"before"},"value":{"kind":"Variable","name":{"kind":"Name","value":"before"}}},{"kind":"Argument","name":{"kind":"Name","value":"order"},"value":{"kind":"ListValue","values":[{"kind":"ObjectValue","fields":[{"kind":"ObjectField","name":{"kind":"Name","value":"rarity"},"value":{"kind":"EnumValue","value":"DESC"}}]},{"kind":"ObjectValue","fields":[{"kind":"ObjectField","name":{"kind":"Name","value":"itemLevel"},"value":{"kind":"EnumValue","value":"DESC"}}]},{"kind":"ObjectValue","fields":[{"kind":"ObjectField","name":{"kind":"Name","value":"dps"},"value":{"kind":"EnumValue","value":"DESC"}}]},{"kind":"ObjectValue","fields":[{"kind":"ObjectField","name":{"kind":"Name","value":"name"},"value":{"kind":"EnumValue","value":"ASC"}}]}]}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"pageInfo"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"hasNextPage"}},{"kind":"Field","name":{"kind":"Name","value":"hasPreviousPage"}},{"kind":"Field","name":{"kind":"Name","value":"startCursor"}},{"kind":"Field","name":{"kind":"Name","value":"endCursor"}}]}},{"kind":"Field","name":{"kind":"Name","value":"edges"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"cursor"}},{"kind":"Field","name":{"kind":"Name","value":"node"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"type"}},{"kind":"Field","name":{"kind":"Name","value":"slot"}},{"kind":"Field","name":{"kind":"Name","value":"rarity"}},{"kind":"Field","name":{"kind":"Name","value":"armor"}},{"kind":"Field","name":{"kind":"Name","value":"dps"}},{"kind":"Field","name":{"kind":"Name","value":"speed"}},{"kind":"Field","name":{"kind":"Name","value":"levelRequirement"}},{"kind":"Field","name":{"kind":"Name","value":"renownRankRequirement"}},{"kind":"Field","name":{"kind":"Name","value":"itemLevel"}},{"kind":"Field","name":{"kind":"Name","value":"uniqueEquipped"}},{"kind":"Field","name":{"kind":"Name","value":"twoHanded"}},{"kind":"Field","name":{"kind":"Name","value":"stats"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"stat"}},{"kind":"Field","name":{"kind":"Name","value":"value"}},{"kind":"Field","name":{"kind":"Name","value":"percentage"}}]}},{"kind":"Field","name":{"kind":"Name","value":"careerRestriction"}},{"kind":"Field","name":{"kind":"Name","value":"raceRestriction"}},{"kind":"Field","name":{"kind":"Name","value":"iconUrl"}},{"kind":"Field","name":{"kind":"Name","value":"talismanSlots"}},{"kind":"Field","name":{"kind":"Name","value":"itemSet"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}}]}}]}}]}},{"kind":"Field","name":{"kind":"Name","value":"nodes"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"type"}},{"kind":"Field","name":{"kind":"Name","value":"slot"}},{"kind":"Field","name":{"kind":"Name","value":"rarity"}},{"kind":"Field","name":{"kind":"Name","value":"armor"}},{"kind":"Field","name":{"kind":"Name","value":"dps"}},{"kind":"Field","name":{"kind":"Name","value":"speed"}},{"kind":"Field","name":{"kind":"Name","value":"levelRequirement"}},{"kind":"Field","name":{"kind":"Name","value":"renownRankRequirement"}},{"kind":"Field","name":{"kind":"Name","value":"itemLevel"}},{"kind":"Field","name":{"kind":"Name","value":"uniqueEquipped"}},{"kind":"Field","name":{"kind":"Name","value":"twoHanded"}},{"kind":"Field","name":{"kind":"Name","value":"stats"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"stat"}},{"kind":"Field","name":{"kind":"Name","value":"value"}},{"kind":"Field","name":{"kind":"Name","value":"percentage"}}]}},{"kind":"Field","name":{"kind":"Name","value":"careerRestriction"}},{"kind":"Field","name":{"kind":"Name","value":"raceRestriction"}},{"kind":"Field","name":{"kind":"Name","value":"iconUrl"}},{"kind":"Field","name":{"kind":"Name","value":"talismanSlots"}},{"kind":"Field","name":{"kind":"Name","value":"itemSet"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}}]}}]}},{"kind":"Field","name":{"kind":"Name","value":"totalCount"}}]}}]}}]} as unknown as DocumentNode<GetPocketItemsQuery, GetPocketItemsQueryVariables>;
export const GetTalismansDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"GetTalismans"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"first"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"Int"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"after"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"last"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"Int"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"before"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"hasStats"}},"type":{"kind":"ListType","type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"Stat"}}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"where"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"ItemFilterInput"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"items"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"where"},"value":{"kind":"Variable","name":{"kind":"Name","value":"where"}}},{"kind":"Argument","name":{"kind":"Name","value":"hasStats"},"value":{"kind":"Variable","name":{"kind":"Name","value":"hasStats"}}},{"kind":"Argument","name":{"kind":"Name","value":"first"},"value":{"kind":"Variable","name":{"kind":"Name","value":"first"}}},{"kind":"Argument","name":{"kind":"Name","value":"after"},"value":{"kind":"Variable","name":{"kind":"Name","value":"after"}}},{"kind":"Argument","name":{"kind":"Name","value":"last"},"value":{"kind":"Variable","name":{"kind":"Name","value":"last"}}},{"kind":"Argument","name":{"kind":"Name","value":"before"},"value":{"kind":"Variable","name":{"kind":"Name","value":"before"}}},{"kind":"Argument","name":{"kind":"Name","value":"order"},"value":{"kind":"ListValue","values":[{"kind":"ObjectValue","fields":[{"kind":"ObjectField","name":{"kind":"Name","value":"rarity"},"value":{"kind":"EnumValue","value":"DESC"}}]},{"kind":"ObjectValue","fields":[{"kind":"ObjectField","name":{"kind":"Name","value":"itemLevel"},"value":{"kind":"EnumValue","value":"DESC"}}]},{"kind":"ObjectValue","fields":[{"kind":"ObjectField","name":{"kind":"Name","value":"dps"},"value":{"kind":"EnumValue","value":"DESC"}}]},{"kind":"ObjectValue","fields":[{"kind":"ObjectField","name":{"kind":"Name","value":"name"},"value":{"kind":"EnumValue","value":"ASC"}}]}]}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"pageInfo"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"hasNextPage"}},{"kind":"Field","name":{"kind":"Name","value":"hasPreviousPage"}},{"kind":"Field","name":{"kind":"Name","value":"startCursor"}},{"kind":"Field","name":{"kind":"Name","value":"endCursor"}}]}},{"kind":"Field","name":{"kind":"Name","value":"edges"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"cursor"}},{"kind":"Field","name":{"kind":"Name","value":"node"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"type"}},{"kind":"Field","name":{"kind":"Name","value":"slot"}},{"kind":"Field","name":{"kind":"Name","value":"rarity"}},{"kind":"Field","name":{"kind":"Name","value":"armor"}},{"kind":"Field","name":{"kind":"Name","value":"dps"}},{"kind":"Field","name":{"kind":"Name","value":"speed"}},{"kind":"Field","name":{"kind":"Name","value":"levelRequirement"}},{"kind":"Field","name":{"kind":"Name","value":"renownRankRequirement"}},{"kind":"Field","name":{"kind":"Name","value":"itemLevel"}},{"kind":"Field","name":{"kind":"Name","value":"uniqueEquipped"}},{"kind":"Field","name":{"kind":"Name","value":"twoHanded"}},{"kind":"Field","name":{"kind":"Name","value":"stats"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"stat"}},{"kind":"Field","name":{"kind":"Name","value":"value"}},{"kind":"Field","name":{"kind":"Name","value":"percentage"}}]}},{"kind":"Field","name":{"kind":"Name","value":"careerRestriction"}},{"kind":"Field","name":{"kind":"Name","value":"raceRestriction"}},{"kind":"Field","name":{"kind":"Name","value":"iconUrl"}},{"kind":"Field","name":{"kind":"Name","value":"talismanSlots"}},{"kind":"Field","name":{"kind":"Name","value":"itemSet"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}}]}}]}}]}},{"kind":"Field","name":{"kind":"Name","value":"nodes"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"type"}},{"kind":"Field","name":{"kind":"Name","value":"slot"}},{"kind":"Field","name":{"kind":"Name","value":"rarity"}},{"kind":"Field","name":{"kind":"Name","value":"armor"}},{"kind":"Field","name":{"kind":"Name","value":"dps"}},{"kind":"Field","name":{"kind":"Name","value":"speed"}},{"kind":"Field","name":{"kind":"Name","value":"levelRequirement"}},{"kind":"Field","name":{"kind":"Name","value":"renownRankRequirement"}},{"kind":"Field","name":{"kind":"Name","value":"itemLevel"}},{"kind":"Field","name":{"kind":"Name","value":"uniqueEquipped"}},{"kind":"Field","name":{"kind":"Name","value":"twoHanded"}},{"kind":"Field","name":{"kind":"Name","value":"stats"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"stat"}},{"kind":"Field","name":{"kind":"Name","value":"value"}},{"kind":"Field","name":{"kind":"Name","value":"percentage"}}]}},{"kind":"Field","name":{"kind":"Name","value":"careerRestriction"}},{"kind":"Field","name":{"kind":"Name","value":"raceRestriction"}},{"kind":"Field","name":{"kind":"Name","value":"iconUrl"}},{"kind":"Field","name":{"kind":"Name","value":"talismanSlots"}},{"kind":"Field","name":{"kind":"Name","value":"itemSet"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}}]}}]}},{"kind":"Field","name":{"kind":"Name","value":"totalCount"}}]}}]}}]} as unknown as DocumentNode<GetTalismansQuery, GetTalismansQueryVariables>;