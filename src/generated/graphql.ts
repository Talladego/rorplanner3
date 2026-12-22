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

export type ActiveCharacterHourFilterInput = {
  readonly and?: InputMaybe<ReadonlyArray<ActiveCharacterHourFilterInput>>;
  /** Career */
  readonly career?: InputMaybe<CareerLineOperationFilterInput>;
  /** Character Id */
  readonly characterId?: InputMaybe<IdOperationFilterInput>;
  /** Level during the hour */
  readonly level?: InputMaybe<UnsignedByteOperationFilterInput>;
  readonly or?: InputMaybe<ReadonlyArray<ActiveCharacterHourFilterInput>>;
  /** Realm of the career */
  readonly realm?: InputMaybe<CareerRealmOperationFilterInput>;
};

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

/** Defines when a policy shall be executed. */
export type ApplyPolicy =
  /** After the resolver was executed. */
  | 'AFTER_RESOLVER'
  /** Before the resolver was executed. */
  | 'BEFORE_RESOLVER'
  /** The policy is applied in the validation step before the execution. */
  | 'VALIDATION';

/** Player Archetypes */
export type Archetype =
  | 'HEALER'
  | 'MELEE_DPS'
  | 'RANGED_DPS'
  | 'TANK';

/** An armor set in the Old World Armory, with one item set for each career */
export type ArmorSet = {
  readonly __typename?: 'ArmorSet';
  readonly id: Scalars['ID']['output'];
  /** The item sets of this armor set, lowest level first */
  readonly itemSets: ReadonlyArray<ItemSet>;
  /** Armory tier of the set (1-8) */
  readonly tier: Scalars['UnsignedByte']['output'];
};


/** An armor set in the Old World Armory, with one item set for each career */
export type ArmorSetItemSetsArgs = {
  usableByCareer?: InputMaybe<Career>;
};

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

/** A career and the number of matching kills it took part in */
export type CareerKillCount = {
  readonly __typename?: 'CareerKillCount';
  /** Career */
  readonly career: Career;
  /** Number of matching kills */
  readonly count: Scalars['Int']['output'];
};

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

export type CareerRealmOperationFilterInput = {
  readonly eq?: InputMaybe<Realm>;
  readonly in?: InputMaybe<ReadonlyArray<Realm>>;
  readonly neq?: InputMaybe<Realm>;
  readonly nin?: InputMaybe<ReadonlyArray<Realm>>;
};

export type Chapter = SearchContent & {
  readonly __typename?: 'Chapter';
  readonly id: Scalars['ID']['output'];
  /** The signed-in user's characters with influence in the chapter, by name. Needs a signed-in user with the game_accounts:read and character_data:read scopes. */
  readonly myCharacters?: Maybe<ReadonlyArray<CharacterInfluence>>;
  readonly name?: Maybe<Scalars['String']['output']>;
  /** Rewards for reaching the chapter's influence tiers. At each tier the player picks one of the rewards their career can use */
  readonly rewards: ReadonlyArray<ChapterInfluenceReward>;
  /** Influence the chapter's first reward takes */
  readonly tier1Influence: Scalars['UnsignedInt']['output'];
  /** Influence the chapter's second reward takes */
  readonly tier2Influence: Scalars['UnsignedInt']['output'];
  /** Influence the chapter's third reward takes */
  readonly tier3Influence: Scalars['UnsignedInt']['output'];
  /** War Journal entries the chapter's influence is earned in */
  readonly warJournalEntries: ReadonlyArray<WarJournalEntry>;
};


export type ChapterMyCharactersArgs = {
  where?: InputMaybe<CharacterInfluenceFilterInput>;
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
  readonly modelId: Scalars['ID']['output'];
  /** First name */
  readonly name: Scalars['String']['output'];
  /** Race */
  readonly race: Race;
  /** Scenario ratings for the character */
  readonly ratings: ReadonlyArray<CharacterRating>;
  /** Current Renown Rank */
  readonly renownRank: Scalars['UnsignedByte']['output'];
  /** The scenarios the character played that started from `from` up to `to`, at most 366 days, each with the character's own scoreboard entry and how their side and the enemy did, and the teammates they played with most. */
  readonly scenarioGames: CharacterScenarioGames;
  /** Whether the character shows its cloak */
  readonly showCloak: Scalars['Boolean']['output'];
  /** Whether the character's cloak shows its guild's heraldry */
  readonly showCloakHeraldry: Scalars['Boolean']['output'];
  /** Whether the character shows its helm */
  readonly showHelm: Scalars['Boolean']['output'];
  /** The character's skirmish scoreboard entries added up a month at a time (UTC), RvR and scenarios apart, over the days from `from` up to `to`. A skirmish counts on the day it ended, within about half an hour of being listed. Days are taken whole, so pass UTC midnights, such as the first of a month. Only months with skirmishes are listed, in order. */
  readonly skirmishMonths: ReadonlyArray<CharacterSkirmishMonth>;
  /** The character's skirmish scoreboard entries added up over the skirmishes matching `where`, for example a period, or only RvR with `scenarioId: { eq: "0" }`. */
  readonly skirmishTotals: SkirmishScoreboardTotals;
};


/** Info about a character */
export type CharacterScenarioGamesArgs = {
  from: Scalars['DateTime']['input'];
  to: Scalars['DateTime']['input'];
};


/** Info about a character */
export type CharacterSkirmishMonthsArgs = {
  from: Scalars['DateTime']['input'];
  to: Scalars['DateTime']['input'];
};


/** Info about a character */
export type CharacterSkirmishTotalsArgs = {
  where?: InputMaybe<SkirmishFilterInput>;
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

/** A character's influence in one chapter, and which of its rewards it has claimed */
export type CharacterInfluence = {
  readonly __typename?: 'CharacterInfluence';
  /** The chapter; null if it is no longer in the world data */
  readonly chapter?: Maybe<Chapter>;
  /** Id of the chapter, also when the chapter is no longer in the world data */
  readonly chapterId: Scalars['ID']['output'];
  readonly character: Character;
  /** Influence gained in the chapter */
  readonly influence: Scalars['UnsignedInt']['output'];
  /** Whether the character has claimed the chapter's first reward */
  readonly tier1Claimed: Scalars['Boolean']['output'];
  /** Whether the character has claimed the chapter's second reward */
  readonly tier2Claimed: Scalars['Boolean']['output'];
  /** Whether the character has claimed the chapter's third reward */
  readonly tier3Claimed: Scalars['Boolean']['output'];
};

/** Filters of a character's influence in chapters */
export type CharacterInfluenceFilterInput = {
  readonly and?: InputMaybe<ReadonlyArray<CharacterInfluenceFilterInput>>;
  /** Id of the chapter */
  readonly chapterId?: InputMaybe<IdOperationFilterInput>;
  /** The character */
  readonly character?: InputMaybe<CharacterFilterInput>;
  /** Influence gained in the chapter */
  readonly influence?: InputMaybe<UnsignedIntOperationFilterInput>;
  readonly or?: InputMaybe<ReadonlyArray<CharacterInfluenceFilterInput>>;
  /** Whether the first reward is claimed */
  readonly tier1Claimed?: InputMaybe<BooleanOperationFilterInput>;
  /** Whether the second reward is claimed */
  readonly tier2Claimed?: InputMaybe<BooleanOperationFilterInput>;
  /** Whether the third reward is claimed */
  readonly tier3Claimed?: InputMaybe<BooleanOperationFilterInput>;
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

/** A character and the number of matching kills they took part in */
export type CharacterKillCount = {
  readonly __typename?: 'CharacterKillCount';
  /** Character information, null if the character no longer exists */
  readonly character?: Maybe<Character>;
  /** Number of matching kills */
  readonly count: Scalars['Int']['output'];
};

/** A character's progress in a live event, as its live event window shows it in game */
export type CharacterLiveEvent = {
  readonly __typename?: 'CharacterLiveEvent';
  readonly character: Character;
  /** When the character last made progress in the event; null if that wasn't recorded */
  readonly lastProgressedAt?: Maybe<Scalars['DateTime']['output']>;
  readonly liveEvent: LiveEvent;
  /** The character's progress: the share of the event's tasks it has done, out of the last stage's threshold, so a stage is reached when this is at least its threshold */
  readonly progress: Scalars['UnsignedInt']['output'];
  /** The event's three reward stages, in order */
  readonly stages: ReadonlyArray<CharacterLiveEventStage>;
  /** The event's tasks for the character's realm, career and race, by id */
  readonly tasks: ReadonlyArray<CharacterLiveEventTask>;
  /** How many of the event's tasks (those that count) the character has done */
  readonly tasksCompleted: Scalars['UnsignedInt']['output'];
  /** How many of the event's tasks count towards its progress for the character */
  readonly tasksTotal: Scalars['UnsignedInt']['output'];
};

/** A reward stage of a live event, and whether the character has reached and claimed it */
export type CharacterLiveEventStage = {
  readonly __typename?: 'CharacterLiveEventStage';
  /** Whether the character has claimed the stage's reward */
  readonly claimed: Scalars['Boolean']['output'];
  /** Whether the character's progress has reached the stage */
  readonly reached: Scalars['Boolean']['output'];
  /** The progress it takes to reach the stage */
  readonly threshold: Scalars['UnsignedInt']['output'];
};

/** A live event task, with how far the character has got */
export type CharacterLiveEventTask = {
  readonly __typename?: 'CharacterLiveEventTask';
  /** How far the character has got: times done for a task without sub-tasks, sub-tasks done for one with them */
  readonly current: Scalars['UnsignedInt']['output'];
  /** Whether the character has done the task */
  readonly done: Scalars['Boolean']['output'];
  readonly id: Scalars['ID']['output'];
  /** The sub-tasks shown to the character: some only once started or done, and hidden ones never */
  readonly subTasks: ReadonlyArray<CharacterLiveEventTask>;
  /** What the task asks for; null until the task is revealed, some time into the event */
  readonly summary?: Maybe<Scalars['String']['output']>;
  /** Whether the task is only shown, and doesn't count towards the event's progress */
  readonly textOnly: Scalars['Boolean']['output'];
  /** The task's title; null until the task is revealed, some time into the event */
  readonly title?: Maybe<Scalars['String']['output']>;
  /** What current goes up to: the times it takes (1 until the task is revealed), or the sub-tasks that count */
  readonly total: Scalars['UnsignedInt']['output'];
};

/** A quest a character is on or has handed in */
export type CharacterQuest = {
  readonly __typename?: 'CharacterQuest';
  readonly character: Character;
  /** When the character handed the quest in; null if it hasn't, or if that wasn't recorded */
  readonly completedAt?: Maybe<Scalars['DateTime']['output']>;
  /** Whether the character has handed the quest in */
  readonly done: Scalars['Boolean']['output'];
  /** The quest's objectives in order, each with how far the character has got */
  readonly objectives: ReadonlyArray<CharacterQuestObjective>;
  /** The quest; null if it is no longer in the world data */
  readonly quest?: Maybe<Quest>;
};

/** Filters of a character's quests */
export type CharacterQuestFilterInput = {
  readonly and?: InputMaybe<ReadonlyArray<CharacterQuestFilterInput>>;
  /** The character */
  readonly character?: InputMaybe<CharacterFilterInput>;
  /** When the character handed the quest in */
  readonly completedAt?: InputMaybe<DateTimeOperationFilterInput>;
  /** Whether the character has handed the quest in */
  readonly done?: InputMaybe<BooleanOperationFilterInput>;
  readonly or?: InputMaybe<ReadonlyArray<CharacterQuestFilterInput>>;
  /** Id of the quest */
  readonly questId?: InputMaybe<IdOperationFilterInput>;
};

/** An objective of a character's quest, with how far the character has got */
export type CharacterQuestObjective = {
  readonly __typename?: 'CharacterQuestObjective';
  /** Times the character has done it so far (the objective's count is how many it takes) */
  readonly count: Scalars['Int']['output'];
  readonly objective: QuestObjective;
};

/** A character's scenario rating */
export type CharacterRating = {
  readonly __typename?: 'CharacterRating';
  /** Character information */
  readonly character: Character;
  /** When the character's last match rated by this rating ended, if known */
  readonly latestMatch?: Maybe<Scalars['DateTime']['output']>;
  /** Mu */
  readonly mu: Scalars['Float']['output'];
  readonly rating: Scalars['Float']['output'];
  /** Rating type */
  readonly ratingType: RatingType;
  /** Season ID; 0 for the perpetual ratings */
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

/** One of a character's scenarios, with how their side and the enemy did */
export type CharacterScenarioGame = {
  readonly __typename?: 'CharacterScenarioGame';
  /** Damage */
  readonly damage: ScenarioSide;
  /** Death blows */
  readonly deathBlows: ScenarioSide;
  /** The character's own scoreboard entry */
  readonly entry: ScenarioScoreboardEntry;
  /** Healing of others */
  readonly healingOthers: ScenarioSide;
  /** Protection of others */
  readonly protectionOthers: ScenarioSide;
  /** The scenario */
  readonly scenario: ScenarioRecord;
};

/** A character's scenarios over a period */
export type CharacterScenarioGames = {
  readonly __typename?: 'CharacterScenarioGames';
  /** The character's teammates in the most of the scenarios, most first */
  readonly allies: ReadonlyArray<ScenarioAlly>;
  /** The scenarios, in the order they started */
  readonly games: ReadonlyArray<CharacterScenarioGame>;
};


/** A character's scenarios over a period */
export type CharacterScenarioGamesAlliesArgs = {
  first?: Scalars['Int']['input'];
};

export type CharacterSeasonStatsFilterInput = {
  readonly and?: InputMaybe<ReadonlyArray<CharacterSeasonStatsFilterInput>>;
  readonly or?: InputMaybe<ReadonlyArray<CharacterSeasonStatsFilterInput>>;
};

/** A character's skirmish scoreboard entries of one month added up */
export type CharacterSkirmishMonth = {
  readonly __typename?: 'CharacterSkirmishMonth';
  /** Start of the month (UTC) */
  readonly month: Scalars['DateTime']['output'];
  /** The month's RvR skirmishes */
  readonly rvr: SkirmishScoreboardTotals;
  /** The month's scenario skirmishes */
  readonly scenarios: SkirmishScoreboardTotals;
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

/** A capital city, which can be sieged */
export type City = {
  readonly __typename?: 'City';
  /** The unique identifier of the city */
  readonly id: Scalars['ID']['output'];
  /** The name of the city */
  readonly name: Scalars['String']['output'];
  /** The realm the city belongs to */
  readonly realm: Realm;
};

export type CitySiegeEvent = Event & {
  readonly __typename?: 'CitySiegeEvent';
  readonly endTime?: Maybe<Scalars['DateTime']['output']>;
  readonly name: Scalars['String']['output'];
  readonly startTime: Scalars['DateTime']['output'];
};

/** A city siege started or ended. The realm that wins more of its instances wins it, the defenders on a tie */
export type CitySiegeLogEntry = EventLogEntry & {
  readonly __typename?: 'CitySiegeLogEntry';
  /** The city sieged */
  readonly city?: Maybe<City>;
  /** Realm that defended the city */
  readonly defendingRealm?: Maybe<Realm>;
  /** How many of the siege's instances Destruction won; null when it started */
  readonly destructionInstanceWins?: Maybe<Scalars['Int']['output']>;
  /** Unique identifier of the entry */
  readonly id: Scalars['ID']['output'];
  /** How many of the siege's instances Order won; null when it started */
  readonly orderInstanceWins?: Maybe<Scalars['Int']['output']>;
  /** The city's rating after the siege, 1 to 5; null when it started */
  readonly rating?: Maybe<Scalars['Byte']['output']>;
  /** Realm that attacked, when it started; realm that won, when it ended */
  readonly realm?: Maybe<Realm>;
  /** When the siege started, in its end's entry; null if the server restarted during it */
  readonly siegeStart?: Maybe<Scalars['DateTime']['output']>;
  /** When it happened */
  readonly time: Scalars['DateTime']['output'];
  /** What happened */
  readonly type: EventLogType;
  /** Zone it happened in, if it happened in one */
  readonly zone?: Maybe<Zone>;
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
  /** The loot groups that can drop from this creature, from the loot tables (not from drops seen), in the order they are rolled: when killed, then when butchered or scavenged. Groups that depend on the looter (a quest, a live event, a requirement) are included and say so */
  readonly lootTable: ReadonlyArray<LootTableGroup>;
  readonly modelName: Scalars['String']['output'];
  readonly name: Scalars['String']['output'];
  /** War Journal entries whose NPC (npcName) is this creature */
  readonly namedInWarJournalEntries: ReadonlyArray<WarJournalEntry>;
  /** Tome of Knowledge Noteworthy Person the creature is; null for none */
  readonly noteworthyPerson?: Maybe<NoteworthyPerson>;
  readonly questsFinisher: ReadonlyArray<Quest>;
  readonly questsStarter: ReadonlyArray<Quest>;
  readonly realm?: Maybe<Realm>;
  readonly spawns: ReadonlyArray<CreatureSpawn>;
  /** Title shown under the creature's name; null for none */
  readonly title?: Maybe<Scalars['String']['output']>;
  /** Items sold by this creature */
  readonly vendorItems?: Maybe<VendorItemsConnection>;
  /** War Journal entry (chapter) the creature is part of; null for none */
  readonly warJournalEntry?: Maybe<WarJournalEntry>;
};


export type CreatureLootTableArgs = {
  includeGeneral?: Scalars['Boolean']['input'];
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
  /** Tome of Knowledge Noteworthy Person the creature is; null for none */
  readonly noteworthyPersonId?: InputMaybe<IdOperationFilterInput>;
  readonly or?: InputMaybe<ReadonlyArray<CreatureFilterInput>>;
  /** Realm */
  readonly realm?: InputMaybe<RealmsOperationFilterInput>;
  /** Title shown under the creature's name */
  readonly title?: InputMaybe<StringOperationFilterInput>;
  /** War Journal entry (chapter) the creature is part of; null for none */
  readonly warJournalEntryId?: InputMaybe<IdOperationFilterInput>;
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
  /** Title shown under the creature's name */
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

/** How the values of a sample are spread, over the whole sample rather than a page of it */
export type Distribution = {
  readonly __typename?: 'Distribution';
  /** The sample counted in bins of a width, aligned to multiples of it, from the bin of the smallest value to the bin of the largest (empty bins between them included). At most 200 bins. */
  readonly histogram: ReadonlyArray<HistogramBin>;
  /** Largest value; null if the sample is empty */
  readonly max?: Maybe<Scalars['Float']['output']>;
  /** Mean of the values; null if the sample is empty */
  readonly mean?: Maybe<Scalars['Float']['output']>;
  /** Smallest value; null if the sample is empty */
  readonly min?: Maybe<Scalars['Float']['output']>;
  /** The value below which each fraction of the sample lies, interpolated linearly between the two closest values (as SQL's PERCENTILE_CONT). Empty if the sample is. */
  readonly percentiles: ReadonlyArray<Percentile>;
  /** Number of values in the sample */
  readonly sampleCount: Scalars['Int']['output'];
};


/** How the values of a sample are spread, over the whole sample rather than a page of it */
export type DistributionHistogramArgs = {
  binWidth: Scalars['Float']['input'];
};


/** How the values of a sample are spread, over the whole sample rather than a page of it */
export type DistributionPercentilesArgs = {
  at?: ReadonlyArray<Scalars['Float']['input']>;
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

/** A connection to a list of items. */
export type EventLogConnection = {
  readonly __typename?: 'EventLogConnection';
  /** A list of edges. */
  readonly edges?: Maybe<ReadonlyArray<EventLogEdge>>;
  /** A flattened list of the nodes. */
  readonly nodes?: Maybe<ReadonlyArray<EventLogEntry>>;
  /** Information to aid in pagination. */
  readonly pageInfo: PageInfo;
  /** Identifies the total count of items in the connection. */
  readonly totalCount: Scalars['Int']['output'];
};

/** An edge in a connection. */
export type EventLogEdge = {
  readonly __typename?: 'EventLogEdge';
  /** A cursor for use in pagination. */
  readonly cursor: Scalars['String']['output'];
  /** The item at the end of the edge. */
  readonly node: EventLogEntry;
};

/** Something that happened on the server, such as a keep taken or a scenario ended. Each kind of entry is a type of its own with what only it has */
export type EventLogEntry = {
  /** Unique identifier of the entry */
  readonly id: Scalars['ID']['output'];
  /** Realm that did it or won, if one did; each type of entry says which */
  readonly realm?: Maybe<Realm>;
  /** When it happened */
  readonly time: Scalars['DateTime']['output'];
  /** What happened */
  readonly type: EventLogType;
  /** Zone it happened in, if it happened in one */
  readonly zone?: Maybe<Zone>;
};

export type EventLogEntryFilterInput = {
  readonly and?: InputMaybe<ReadonlyArray<EventLogEntryFilterInput>>;
  /** Instance of the scenario it is about */
  readonly instanceId?: InputMaybe<IdOperationFilterInput>;
  readonly or?: InputMaybe<ReadonlyArray<EventLogEntryFilterInput>>;
  /** Realm that did it or won */
  readonly realm?: InputMaybe<NullableOfRealmsOperationFilterInput>;
  /** When it happened */
  readonly time?: InputMaybe<DateTimeOperationFilterInput>;
  /** What happened */
  readonly type?: InputMaybe<EventLogTypeOperationFilterInput>;
  /** Zone it happened in */
  readonly zoneId?: InputMaybe<IdOperationFilterInput>;
};

/** What an event log entry tells happened */
export type EventLogType =
  /** A city siege ended; the entry's realm won */
  | 'CITY_SIEGE_ENDED'
  /** A city siege started; the entry's realm attacks */
  | 'CITY_SIEGE_STARTED'
  /** The siege of a fortress ended; the entry's realm won */
  | 'FORTRESS_SIEGE_ENDED'
  /** The siege of a fortress started; the entry's realm attacks */
  | 'FORTRESS_SIEGE_STARTED'
  /** A realm took a keep by killing its lord; the entry's realm took it */
  | 'KEEP_CAPTURED'
  /** A live event ended */
  | 'LIVE_EVENT_ENDED'
  /** A live event started */
  | 'LIVE_EVENT_STARTED'
  /** A scenario ended; the entry's realm won, none for a draw */
  | 'SCENARIO_ENDED'
  /** A scenario started. It is logged when the scenario ends, so it can appear after entries newer than it */
  | 'SCENARIO_STARTED'
  /** A Zandri expedition ended; the entry's realm won, none if it closed without a winner */
  | 'ZANDRI_EXPEDITION_ENDED'
  /** A Zandri expedition started */
  | 'ZANDRI_EXPEDITION_STARTED'
  /** An RvR zone opened for capture */
  | 'ZONE_CONTESTED'
  /** An RvR zone locked; the entry's realm won it, none for a draw */
  | 'ZONE_LOCKED';

export type EventLogTypeOperationFilterInput = {
  readonly eq?: InputMaybe<EventLogType>;
  readonly in?: InputMaybe<ReadonlyArray<EventLogType>>;
  readonly neq?: InputMaybe<EventLogType>;
  readonly nin?: InputMaybe<ReadonlyArray<EventLogType>>;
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

/** A fortress at the end of a tier 4 campaign */
export type Fortress = {
  readonly __typename?: 'Fortress';
  /** The unique identifier of the fortress */
  readonly id: Scalars['ID']['output'];
  /** The name of the fortress */
  readonly name: Scalars['String']['output'];
  /** The realm that defends the fortress */
  readonly realm: Realm;
  /** The zone the fortress is in */
  readonly zone?: Maybe<Zone>;
};

/** The siege of a fortress started or ended */
export type FortressSiegeLogEntry = EventLogEntry & {
  readonly __typename?: 'FortressSiegeLogEntry';
  /** Realm that defended the fortress */
  readonly defendingRealm?: Maybe<Realm>;
  /** The fortress sieged */
  readonly fortress?: Maybe<Fortress>;
  /** Unique identifier of the entry */
  readonly id: Scalars['ID']['output'];
  /** Realm that attacked, when it started; realm that won, when it ended */
  readonly realm?: Maybe<Realm>;
  /** When it happened */
  readonly time: Scalars['DateTime']['output'];
  /** What happened */
  readonly type: EventLogType;
  /** Zone it happened in, if it happened in one */
  readonly zone?: Maybe<Zone>;
};

/** One of the signed-in user's game accounts */
export type GameAccount = {
  readonly __typename?: 'GameAccount';
  /** The account's characters, by name */
  readonly characters: ReadonlyArray<Character>;
  /** The name the user signs in to the game with, when their account gives it */
  readonly name?: Maybe<Scalars['String']['output']>;
};

export type GameObject = SearchContent & {
  readonly __typename?: 'GameObject';
  readonly id: Scalars['ID']['output'];
  /** The loot groups that can drop from this game object when used, from the loot tables (not from drops seen), in the order they are rolled. Groups that depend on the looter (a quest, a live event, a requirement) are included and say so */
  readonly lootTable: ReadonlyArray<LootTableGroup>;
  readonly modelName?: Maybe<Scalars['String']['output']>;
  /** The name of the Game Object */
  readonly name: Scalars['String']['output'];
  readonly questsFinisher: ReadonlyArray<Quest>;
  readonly questsStarter: ReadonlyArray<Quest>;
  readonly spawns: ReadonlyArray<GameObjectSpawn>;
};


export type GameObjectLootTableArgs = {
  includeGeneral?: Scalars['Boolean']['input'];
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
  readonly gameObject?: Maybe<GameObject>;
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

/** A guild and the number of matching kills it took part in */
export type GuildKillCount = {
  readonly __typename?: 'GuildKillCount';
  /** Number of matching kills */
  readonly count: Scalars['Int']['output'];
  /** Guild information, null if the guild no longer exists */
  readonly guild?: Maybe<Guild>;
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

/** A guild that fought the guild asked about, with the kills between them */
export type GuildRival = {
  readonly __typename?: 'GuildRival';
  /** Members of the guild asked about killed by members of the rival guild */
  readonly deaths: Scalars['Int']['output'];
  /** The rival guild, null if it no longer exists */
  readonly guild?: Maybe<Guild>;
  /** Id of the rival guild */
  readonly guildId: Scalars['ID']['output'];
  /** Members of the rival guild killed by members of the guild asked about */
  readonly kills: Scalars['Int']['output'];
};

export type GuildRivalOrder =
  /** The guilds that killed the guild asked about the most */
  | 'DEATHS'
  /** The guilds the guild asked about killed the most */
  | 'KILLS';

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
  readonly figurePartId?: Maybe<Scalars['ID']['output']>;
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
  readonly figurePartId?: Maybe<Scalars['ID']['output']>;
  /** Pattern id */
  readonly id: Scalars['ID']['output'];
  /** Internal name; not shown in game */
  readonly name: Scalars['String']['output'];
  /** Races the heraldry editor offers the pattern to */
  readonly races: ReadonlyArray<Race>;
  /** Banner shape (1-5) the pattern is drawn on */
  readonly shape: Scalars['Int']['output'];
};

export type HistogramBin = {
  readonly __typename?: 'HistogramBin';
  /** Number of values in the bin */
  readonly count: Scalars['Int']['output'];
  /** Smallest value in the bin */
  readonly from: Scalars['Float']['output'];
  /** The bin's values are below this */
  readonly to: Scalars['Float']['output'];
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

/** How the recorded runs of an instance encounter over a period went, counted over all of them rather than a page of runs. A run is one attempt at the encounter, ending in a kill (completed) or a wipe. */
export type InstanceEncounterSummary = {
  readonly __typename?: 'InstanceEncounterSummary';
  /** Recorded runs in the period, completed or not */
  readonly attempts: Scalars['Int']['output'];
  /** Recorded runs in the period that completed the encounter */
  readonly completed: Scalars['Int']['output'];
  /** Deaths of all players in each summarised run */
  readonly deaths: Distribution;
  /** Duration of the summarised runs, in seconds */
  readonly durationSeconds: Distribution;
  /** The encounter */
  readonly encounter?: Maybe<InstanceEncounter>;
  /** Id of the encounter within the instance */
  readonly encounterId: Scalars['ID']['output'];
  /** Id of the instance */
  readonly instanceId: Scalars['ID']['output'];
  /** Runs summarised: the completed ones, or every attempt when wipes are included */
  readonly runs: Scalars['Int']['output'];
  /** Summarised runs without a recorded scoreboard, left out of deaths */
  readonly unknownDeaths: Scalars['Int']['output'];
  /** Summarised runs without a recorded end, left out of durationSeconds */
  readonly unknownDurations: Scalars['Int']['output'];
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
  readonly modelId?: Maybe<Scalars['ID']['output']>;
  /** Where the signed-in user's characters have the item: equipped, carried or banked, by character. Needs a signed-in user with the game_accounts:read and character_data:read scopes. */
  readonly myItems?: Maybe<ReadonlyArray<OwnedItem>>;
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
  /** Vendors that trade this item. What they sell can be narrowed with the where filter (for example where: { item: { slot: { eq: BODY } } }) */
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


export type ItemMyItemsArgs = {
  where?: InputMaybe<OwnedItemFilterInput>;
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
  where?: InputMaybe<VendorItemFilterInput>;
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
  /** Stats, for example stats: { some: { stat: { eq: STRENGTH } } }; items with several stats with and: [{ stats: ... }, { stats: ... }] */
  readonly stats?: InputMaybe<ListFilterInputTypeOfItemStatFilterInput>;
  /** Number of talisman slots */
  readonly talismanSlots?: InputMaybe<UnsignedByteOperationFilterInput>;
  /** Type */
  readonly type?: InputMaybe<ItemTypeOperationFilterInput>;
  /** Unique equipped */
  readonly uniqueEquipped?: InputMaybe<BooleanOperationFilterInput>;
};

/** Where a character keeps an item */
export type ItemLocation =
  | 'BACKPACK'
  | 'BANK'
  | 'CRAFTING'
  | 'CURRENCY'
  | 'EQUIPPED'
  | 'OVERFLOW'
  | 'QUEST';

export type ItemLocationOperationFilterInput = {
  readonly eq?: InputMaybe<ItemLocation>;
  readonly in?: InputMaybe<ReadonlyArray<ItemLocation>>;
  readonly neq?: InputMaybe<ItemLocation>;
  readonly nin?: InputMaybe<ReadonlyArray<ItemLocation>>;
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
  /** The Old World Armory armor set this item set belongs to, if any */
  readonly armorSet?: Maybe<ArmorSet>;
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

export type ItemStatFilterInput = {
  readonly and?: InputMaybe<ReadonlyArray<ItemStatFilterInput>>;
  readonly or?: InputMaybe<ReadonlyArray<ItemStatFilterInput>>;
  /** If the value is a percentage rather than a flat amount */
  readonly percentage?: InputMaybe<BooleanOperationFilterInput>;
  /** Stat the item modifies */
  readonly stat?: InputMaybe<StatsOperationFilterInput>;
  /** Amount added to the stat */
  readonly value?: InputMaybe<ShortOperationFilterInput>;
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

/** A realm took a keep by killing its lord */
export type KeepCapturedLogEntry = EventLogEntry & {
  readonly __typename?: 'KeepCapturedLogEntry';
  /** Unique identifier of the entry */
  readonly id: Scalars['ID']['output'];
  /** The keep taken */
  readonly keep?: Maybe<Keep>;
  /** The guild that had claimed the keep and lost it; null if none had */
  readonly lostByGuild?: Maybe<Guild>;
  /** Realm that took the keep */
  readonly realm?: Maybe<Realm>;
  /** When it happened */
  readonly time: Scalars['DateTime']['output'];
  /** What happened */
  readonly type: EventLogType;
  /** Zone it happened in, if it happened in one */
  readonly zone?: Maybe<Zone>;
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
  readonly objectiveId?: Maybe<Scalars['ID']['output']>;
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
  /** The renown the kill was worth, shared out among the killers by damage: after the victim's recent deaths, NPC damage and the victim's renown worth, but before each killer's own modifiers, such as Against All Odds. 0 if it gave none. Kills before December 2026 have the base renown for the victim's rank and level instead, and the oldest ones 0. */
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

export type KillHourFilterInput = {
  readonly and?: InputMaybe<ReadonlyArray<KillHourFilterInput>>;
  /** Career of the killer */
  readonly killerCareer?: InputMaybe<CareerLineOperationFilterInput>;
  /** Realm of the killer */
  readonly killerRealm?: InputMaybe<CareerRealmOperationFilterInput>;
  readonly or?: InputMaybe<ReadonlyArray<KillHourFilterInput>>;
  /** Whether the killer did all the damage */
  readonly solo?: InputMaybe<BooleanOperationFilterInput>;
  /** Career of the victim */
  readonly victimCareer?: InputMaybe<CareerLineOperationFilterInput>;
  /** Realm of the victim */
  readonly victimRealm?: InputMaybe<CareerRealmOperationFilterInput>;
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
  /** The number of matching kills in each hour of the week, in UTC: 168 counts, where index `day * 24 + hour` holds day 0 (Sunday) to 6 (Saturday). Null unless the filter limits the kills to one killer or victim character or guild, or with `in` to at most 100 of them. */
  readonly hourOfWeekHistogram?: Maybe<ReadonlyArray<Scalars['Int']['output']>>;
  /** A flattened list of the nodes. */
  readonly nodes?: Maybe<ReadonlyArray<Kill>>;
  /** Information to aid in pagination. */
  readonly pageInfo: PageInfo;
  /** The careers of the characters who took part in the most matching kills, with the killing blow or an assist. A kill counts once for each attacker, so two attackers of one career count it twice. Null unless the filter limits the kills to one killer or victim character or guild, or with `in` to at most 100 of them. */
  readonly topAttackerCareers?: Maybe<ReadonlyArray<CareerKillCount>>;
  /** The characters who took part in the most matching kills, with the killing blow or an assist, counted once per kill. Null unless the filter limits the kills to one killer or victim character or guild, or with `in` to at most 100 of them. */
  readonly topAttackers?: Maybe<ReadonlyArray<CharacterKillCount>>;
  /** The careers killed most often among the matching kills. Null unless the filter limits the kills to one killer or victim character or guild, or with `in` to at most 100 of them. */
  readonly topVictimCareers?: Maybe<ReadonlyArray<CareerKillCount>>;
  /** The guilds of the characters killed most often among the matching kills, leaving out victims without a guild. Null unless the filter limits the kills to one killer or victim character or guild, or with `in` to at most 100 of them. */
  readonly topVictimGuilds?: Maybe<ReadonlyArray<GuildKillCount>>;
  /** The characters killed most often among the matching kills. Null unless the filter limits the kills to one killer or victim character or guild, or with `in` to at most 100 of them. */
  readonly topVictims?: Maybe<ReadonlyArray<CharacterKillCount>>;
  /** The zones with the most matching kills. Null unless the filter limits the kills to one killer or victim character or guild, or with `in` to at most 100 of them. */
  readonly topZones?: Maybe<ReadonlyArray<ZoneKillCount>>;
  /** Identifies the total count of items in the connection. */
  readonly totalCount: Scalars['Int']['output'];
};


/** A connection to a list of items. */
export type KillsConnectionTopAttackerCareersArgs = {
  first?: Scalars['Int']['input'];
};


/** A connection to a list of items. */
export type KillsConnectionTopAttackersArgs = {
  first?: Scalars['Int']['input'];
};


/** A connection to a list of items. */
export type KillsConnectionTopVictimCareersArgs = {
  first?: Scalars['Int']['input'];
};


/** A connection to a list of items. */
export type KillsConnectionTopVictimGuildsArgs = {
  first?: Scalars['Int']['input'];
};


/** A connection to a list of items. */
export type KillsConnectionTopVictimsArgs = {
  first?: Scalars['Int']['input'];
};


/** A connection to a list of items. */
export type KillsConnectionTopZonesArgs = {
  first?: Scalars['Int']['input'];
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

export type KillsPoint = {
  readonly __typename?: 'KillsPoint';
  /** Number of kills made by Destruction characters */
  readonly destruction: Scalars['Int']['output'];
  /** Start of the hour (UTC) */
  readonly hour: Scalars['DateTime']['output'];
  /** Number of kills made by Order characters */
  readonly order: Scalars['Int']['output'];
  /** Number of kills */
  readonly total: Scalars['Int']['output'];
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
  /** Description of the landmark; null for none */
  readonly description?: Maybe<Scalars['String']['output']>;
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

export type ListFilterInputTypeOfItemStatFilterInput = {
  readonly all?: InputMaybe<ItemStatFilterInput>;
  readonly any?: InputMaybe<Scalars['Boolean']['input']>;
  readonly none?: InputMaybe<ItemStatFilterInput>;
  readonly some?: InputMaybe<ItemStatFilterInput>;
};

export type ListFilterInputTypeOfScenarioScoreboardEntryFilterInput = {
  readonly all?: InputMaybe<ScenarioScoreboardEntryFilterInput>;
  readonly any?: InputMaybe<Scalars['Boolean']['input']>;
  readonly none?: InputMaybe<ScenarioScoreboardEntryFilterInput>;
  readonly some?: InputMaybe<ScenarioScoreboardEntryFilterInput>;
};

export type ListFilterInputTypeOfSkirmishScoreboardEntryFilterInput = {
  readonly all?: InputMaybe<SkirmishScoreboardEntryFilterInput>;
  readonly any?: InputMaybe<Scalars['Boolean']['input']>;
  readonly none?: InputMaybe<SkirmishScoreboardEntryFilterInput>;
  readonly some?: InputMaybe<SkirmishScoreboardEntryFilterInput>;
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
  /** What kind of live event it is, as the server runs it */
  readonly kind: LiveEventKind;
  readonly name: Scalars['String']['output'];
  readonly startTime: Scalars['DateTime']['output'];
};

export type LiveEventFilterInput = {
  readonly and?: InputMaybe<ReadonlyArray<LiveEventFilterInput>>;
  /** When it ends */
  readonly endTime?: InputMaybe<DateTimeOperationFilterInput>;
  /** Live event Id */
  readonly id?: InputMaybe<IdOperationFilterInput>;
  /** What kind of live event it is, as the server runs it */
  readonly kind?: InputMaybe<LiveEventKindOperationFilterInput>;
  /** Name */
  readonly name?: InputMaybe<StringOperationFilterInput>;
  readonly or?: InputMaybe<ReadonlyArray<LiveEventFilterInput>>;
  /** When it starts */
  readonly startTime?: InputMaybe<DateTimeOperationFilterInput>;
};

/** What kind of live event it is, as the server runs it (not from its name or dates) */
export type LiveEventKind =
  /** A live event, shown in the live event window with its tasks and rewards */
  | 'LIVE_EVENT'
  /** A weekend warfront: its scenarios are shown as a weekend warfront rather than a live event in the scenario queue */
  | 'WEEKEND_WARFRONT'
  /** A week-long event, such as the weekly ranked and RvR warfronts: its scenarios are shown as weekly in the scenario queue */
  | 'WEEKLY';

export type LiveEventKindOperationFilterInput = {
  readonly eq?: InputMaybe<LiveEventKind>;
  readonly in?: InputMaybe<ReadonlyArray<LiveEventKind>>;
  readonly neq?: InputMaybe<LiveEventKind>;
  readonly nin?: InputMaybe<ReadonlyArray<LiveEventKind>>;
};

/** A live event started or ended */
export type LiveEventLogEntry = EventLogEntry & {
  readonly __typename?: 'LiveEventLogEntry';
  /** Unique identifier of the entry */
  readonly id: Scalars['ID']['output'];
  /** The live event, if it is still there */
  readonly liveEvent?: Maybe<LiveEvent>;
  /** Id of the live event, which is there even if the live event no longer is */
  readonly liveEventId: Scalars['ID']['output'];
  /** No realm */
  readonly realm?: Maybe<Realm>;
  /** When it happened */
  readonly time: Scalars['DateTime']['output'];
  /** What happened */
  readonly type: EventLogType;
  /** Zone it happened in, if it happened in one */
  readonly zone?: Maybe<Zone>;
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

export type LootTableEvent =
  /** Gathered from the corpse with the Butchering skill, after it has been looted */
  | 'BUTCHER'
  /** Got by using the game object */
  | 'INTERACT'
  /** Looted from the corpse after a kill */
  | 'KILL'
  /** Gathered from the corpse with the Scavenging skill, after it has been looted, if it can't be butchered */
  | 'SCAVENGE';

/** A loot group that can drop from a creature or game object. When it is looted, the group is rolled dropCount times plus 0 to dropCountRandomExtra more; each roll drops one of its items with the group's drop chance. */
export type LootTableGroup = {
  readonly __typename?: 'LootTableGroup';
  /** Chance (0-1) that a roll drops an item */
  readonly dropChance: Scalars['Float']['output'];
  /** Number of rolls */
  readonly dropCount: Scalars['Int']['output'];
  /** Up to this many more rolls, picked evenly from 0 */
  readonly dropCountRandomExtra: Scalars['Int']['output'];
  /** How the items are got */
  readonly event: LootTableEvent;
  /** When the group applies to the looter (it is rolled, whether or not it drops anything), the groups after it in the list aren't rolled */
  readonly exclusive: Scalars['Boolean']['output'];
  /** Each item it drops is given to every member of the looter's group nearby who can use it */
  readonly grantedToWholeGroup: Scalars['Boolean']['output'];
  /** The group drops only for looters who meet a further requirement */
  readonly hasRequirement: Scalars['Boolean']['output'];
  readonly id: Scalars['ID']['output'];
  /** The items it can drop here, most likely first */
  readonly items: ReadonlyArray<LootTableItem>;
  /** The group drops only while this live event runs */
  readonly liveEvent?: Maybe<LiveEvent>;
  /** The group drops only for looters with this quest active */
  readonly requiredQuest?: Maybe<Quest>;
  /** The group drops only for looters on this quest objective */
  readonly requiredQuestObjectiveId?: Maybe<Scalars['ID']['output']>;
  /** True if the group is for this creature, one of its creature groups or this game object; false if it drops from any that its rank, level and zone allow */
  readonly specific: Scalars['Boolean']['output'];
};

/** An item a loot group can drop */
export type LootTableItem = {
  readonly __typename?: 'LootTableItem';
  /** Chance (0-1) that the item is the one picked when a roll of the group drops something, averaged over the levels the creature can have */
  readonly chance: Scalars['Float']['output'];
  /** Chance (0-1) that a roll of the group gives this item: the group's drop chance times the item's chance. The looter's loot chance bonuses aren't included */
  readonly dropChance: Scalars['Float']['output'];
  readonly item: Item;
  /** Highest level (capped at the level cap) of the looted unit the item drops from */
  readonly maxLevel: Scalars['UnsignedByte']['output'];
  /** Lowest level (capped at the level cap) of the looted unit the item drops from */
  readonly minLevel: Scalars['UnsignedByte']['output'];
  /** Weight of the item when the group picks one of the items for the looted unit's level */
  readonly weight: Scalars['Float']['output'];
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

/** An entry of the Tome of Knowledge's Noteworthy Persons */
export type NoteworthyPerson = {
  readonly __typename?: 'NoteworthyPerson';
  /** Creatures that are the person */
  readonly creatures: ReadonlyArray<Creature>;
  /** Id of the entry */
  readonly id: Scalars['ID']['output'];
  /** Name of the person */
  readonly name?: Maybe<Scalars['String']['output']>;
  /** Realm shown the entry; NEUTRAL is both */
  readonly realm: Realm;
  /** Text of the entry */
  readonly text?: Maybe<Scalars['String']['output']>;
  /** Zone the entry is listed under; null for none */
  readonly zone?: Maybe<Zone>;
};

export type NullableOfRealmsOperationFilterInput = {
  readonly eq?: InputMaybe<Realm>;
  readonly in?: InputMaybe<ReadonlyArray<InputMaybe<Realm>>>;
  readonly neq?: InputMaybe<Realm>;
  readonly nin?: InputMaybe<ReadonlyArray<InputMaybe<Realm>>>;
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

/** One of the signed-in user's characters, with what only its owner may see */
export type OwnedCharacter = {
  readonly __typename?: 'OwnedCharacter';
  /** Slots in the backpack, those bought included */
  readonly backpackSlots: Scalars['Int']['output'];
  /** Slots in the bank, those bought included */
  readonly bankSlots: Scalars['Int']['output'];
  /** The character as anyone may see it */
  readonly character: Character;
  /** Influence gained in each chapter the character has any, by chapter */
  readonly influences: ReadonlyArray<CharacterInfluence>;
  /** The character's items, equipped, carried and banked, by name */
  readonly items: ReadonlyArray<OwnedItem>;
  /** When the character last entered the world; null if it never has */
  readonly lastLoggedIn?: Maybe<Scalars['DateTime']['output']>;
  /** The character's progress in the live events it has taken part in since they last started, latest first; live events that aren't enabled or are hidden are left out */
  readonly liveEvents: ReadonlyArray<CharacterLiveEvent>;
  /** Money carried, in brass: 100 brass is a silver, 100 silver a gold */
  readonly money: Scalars['UnsignedInt']['output'];
  /** Whether the character is in the world now */
  readonly online: Scalars['Boolean']['output'];
  /** Time played, in seconds */
  readonly playedTime: Scalars['UnsignedInt']['output'];
  /** The character's quests: those it is on by quest, then those it handed in, latest first */
  readonly quests: ReadonlyArray<CharacterQuest>;
  /** Renown gained towards the next renown rank */
  readonly renown: Scalars['UnsignedInt']['output'];
  /** Renown the current renown rank takes to the next; null at the last rank */
  readonly renownForRank?: Maybe<Scalars['UnsignedInt']['output']>;
  /** Rested experience: experience the character gains doubled, up to this much */
  readonly restXp: Scalars['UnsignedInt']['output'];
  /** Tome of Knowledge entries the character has unlocked, by id; an unlock of an entry no longer in the world data is left out */
  readonly tomeUnlocks?: Maybe<TomeUnlocksConnection>;
  /** Experience gained towards the next level */
  readonly xp: Scalars['UnsignedInt']['output'];
  /** Experience the current level takes to the next; null at the last level */
  readonly xpForLevel?: Maybe<Scalars['UnsignedInt']['output']>;
};


/** One of the signed-in user's characters, with what only its owner may see */
export type OwnedCharacterInfluencesArgs = {
  where?: InputMaybe<CharacterInfluenceFilterInput>;
};


/** One of the signed-in user's characters, with what only its owner may see */
export type OwnedCharacterItemsArgs = {
  where?: InputMaybe<OwnedItemFilterInput>;
};


/** One of the signed-in user's characters, with what only its owner may see */
export type OwnedCharacterQuestsArgs = {
  where?: InputMaybe<CharacterQuestFilterInput>;
};


/** One of the signed-in user's characters, with what only its owner may see */
export type OwnedCharacterTomeUnlocksArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
  where?: InputMaybe<TomeOfKnowledgeEntryFilterInput>;
};

/** An item one of the signed-in user's characters has, and where it is */
export type OwnedItem = {
  readonly __typename?: 'OwnedItem';
  /** For an item in one of the character's extra banks, that bank's name; null otherwise */
  readonly bank?: Maybe<Scalars['String']['output']>;
  /** Whether it is bound to the character */
  readonly bound: Scalars['Boolean']['output'];
  /** The character that has it */
  readonly character: Character;
  /** How many there are in the stack */
  readonly count: Scalars['Int']['output'];
  /** The slot it is equipped in; null when it isn't equipped */
  readonly equipSlot?: Maybe<EquipSlot>;
  readonly item: Item;
  /** Where the character keeps it */
  readonly location: ItemLocation;
  /** Primary dye applied to it; null when undyed */
  readonly primaryDye?: Maybe<Dye>;
  /** Secondary dye applied to it; null when undyed */
  readonly secondaryDye?: Maybe<Dye>;
  /** Its slot there, from 0 (for an equipped item, its equipment slot) */
  readonly slot: Scalars['Int']['output'];
  /** Talismans slotted in it */
  readonly talismans: ReadonlyArray<Item>;
};

/** Filters of the items the signed-in user's characters have */
export type OwnedItemFilterInput = {
  readonly and?: InputMaybe<ReadonlyArray<OwnedItemFilterInput>>;
  /** The extra bank it is in; null when it isn't in one */
  readonly bank?: InputMaybe<StringOperationFilterInput>;
  /** Whether it is bound to the character */
  readonly bound?: InputMaybe<BooleanOperationFilterInput>;
  /** The character that has it */
  readonly character?: InputMaybe<CharacterFilterInput>;
  /** How many there are in the stack */
  readonly count?: InputMaybe<IntOperationFilterInput>;
  /** The item */
  readonly item?: InputMaybe<ItemFilterInput>;
  /** Where the character keeps it */
  readonly location?: InputMaybe<ItemLocationOperationFilterInput>;
  readonly or?: InputMaybe<ReadonlyArray<OwnedItemFilterInput>>;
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

export type Percentile = {
  readonly __typename?: 'Percentile';
  /** Fraction of the sample, from 0 to 1 */
  readonly at: Scalars['Float']['output'];
  /** The value below which that fraction of the sample lies */
  readonly value: Scalars['Float']['output'];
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
  readonly zoneId: Scalars['ID']['output'];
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
  /** Number of characters participating in one or more kills, per hour. The period is expanded to whole hours and can be at most 31 days. Recent hours are only included once they have been processed, which happens shortly after they end. The characters counted can be narrowed with the where filter (for example where: { realm: { eq: ORDER }, level: { gte: 40 } }). */
  readonly activeCharactersSeries: ReadonlyArray<ActiveCharactersPoint>;
  /** Get one Old World Armory armor set by Id */
  readonly armorSet?: Maybe<ArmorSet>;
  /** The Old World Armory's armor sets, by tier */
  readonly armorSets: ReadonlyArray<ArmorSet>;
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
  /** What has happened on the server, newest first: zones locked and contested, keeps taken, fortress and city sieges, live events, scenarios, Zandri expeditions. A cursor is its entry rather than a position, so new entries do not shift the pages after it */
  readonly eventLog?: Maybe<EventLogConnection>;
  readonly events: ReadonlyArray<Event>;
  /** Get one game object */
  readonly gameObject?: Maybe<GameObject>;
  /** Query for game objects matching a filter */
  readonly gameObjects?: Maybe<GameObjectsConnection>;
  /** Get one guild */
  readonly guild?: Maybe<Guild>;
  /** The guilds a guild fought over a period, with the kills each way between them, counted by the killer's and the victim's guild at the time of the kill (assists aren't counted). The period can be at most 366 days. */
  readonly guildRivals: ReadonlyArray<GuildRival>;
  /** Query for guilds matching a filter */
  readonly guilds?: Maybe<GuildsConnection>;
  /** Get information on an instance */
  readonly instance?: Maybe<Instance>;
  /** Get information on an instance encounter run */
  readonly instanceEncounterRun?: Maybe<InstanceEncounterRun>;
  /** Query for instance encounter runs matching a filter */
  readonly instanceEncounterRuns?: Maybe<InstanceEncounterRunsConnection>;
  /** How the runs of an instance's encounters that started in a period went: their counts, and how their durations and deaths are spread, over every recorded run rather than a page of them. One summary per encounter, in encounter order, including encounters without runs in the period. The period can be at most 366 days. */
  readonly instanceEncounterSummaries: ReadonlyArray<InstanceEncounterSummary>;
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
  /** Where kills happened on the map of a zone or a scenario instance, counted in a 64 by 64 grid over the map. Either zoneId or instanceId is needed; the kills counted can be narrowed with the where filter (for example where: { time: { gte: "2008-09-18T00:00:00Z" } }) */
  readonly killsHeatmap: ReadonlyArray<KillsHeatmapPoint>;
  /** Number of kills recorded per hour, counting every kill rather than the characters taking part in them (see activeCharactersSeries for those). The period is expanded to whole hours and can be at most 31 days. Recent hours are only included once they have been counted, which happens shortly after they end, so an hour without a point hasn't been counted yet, while a point with a total of 0 is an hour without kills. The kills counted can be narrowed with the where filter (for example where: { killerRealm: { eq: ORDER }, victimCareer: { eq: CHOSEN }, solo: { eq: true } }). */
  readonly killsSeries: ReadonlyArray<KillsPoint>;
  /** Get one live event, if it is enabled */
  readonly liveEvent?: Maybe<LiveEvent>;
  /** The enabled live events that run at some point during a period (they start before it ends and end after it starts), earliest first. The period can be at most 366 days. The live events returned can be narrowed with the where filter (for example where: { kind: { eq: WEEKEND_WARFRONT } }). */
  readonly liveEvents: ReadonlyArray<LiveEvent>;
  /** The signed-in user. Needs a WarAccounts access token with the game_accounts:read scope (Authorization: Bearer). */
  readonly me: Viewer;
  readonly monthlyGuildKillLeaderboard: ReadonlyArray<KillGuildLeaderboardEntry>;
  readonly monthlyKillLeaderboard: ReadonlyArray<KillLeaderboardEntry>;
  /** Get one guild */
  readonly quest?: Maybe<Quest>;
  /** Query for quests matching a filter */
  readonly quests?: Maybe<QuestsConnection>;
  /** A month of the Deathmatch leaderboard by id; this month without one */
  readonly rankedMonth?: Maybe<RankedMonth>;
  /** The months of the Deathmatch leaderboard, this one first and back to the first that has a board */
  readonly rankedMonths: ReadonlyArray<RankedMonth>;
  /**
   * A ranked season by id; the one in progress without one, if there is one
   * @deprecated The leaderboard is monthly now: use rankedMonth
   */
  readonly rankedSeason?: Maybe<RankedSeason>;
  /**
   * The ranked seasons, kept as they ended
   * @deprecated The leaderboard is monthly now: use rankedMonths
   */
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
  where?: InputMaybe<ActiveCharacterHourFilterInput>;
};


export type QueryArmorSetArgs = {
  id: Scalars['ID']['input'];
};


export type QueryArmorSetsArgs = {
  tier?: InputMaybe<Scalars['UnsignedByte']['input']>;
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


export type QueryEventLogArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
  where?: InputMaybe<EventLogEntryFilterInput>;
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


export type QueryGuildRivalsArgs = {
  from: Scalars['DateTime']['input'];
  guildId: Scalars['ID']['input'];
  limit?: Scalars['Int']['input'];
  orderBy?: GuildRivalOrder;
  rivalGuildId?: InputMaybe<Scalars['ID']['input']>;
  to: Scalars['DateTime']['input'];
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


export type QueryInstanceEncounterSummariesArgs = {
  encounterIds?: InputMaybe<ReadonlyArray<Scalars['ID']['input']>>;
  from: Scalars['DateTime']['input'];
  includeWipes?: Scalars['Boolean']['input'];
  instanceId: Scalars['ID']['input'];
  to: Scalars['DateTime']['input'];
};


export type QueryInstanceRunArgs = {
  id: Scalars['ID']['input'];
};


export type QueryInstanceRunsArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  characterId?: InputMaybe<Scalars['ID']['input']>;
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
  instanceId?: InputMaybe<Scalars['ID']['input']>;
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
  where?: InputMaybe<KillFilterInput>;
  zoneId?: InputMaybe<Scalars['ID']['input']>;
};


export type QueryKillsSeriesArgs = {
  from: Scalars['DateTime']['input'];
  killerCareer?: InputMaybe<Career>;
  realm?: InputMaybe<Realm>;
  soloOnly?: Scalars['Boolean']['input'];
  to: Scalars['DateTime']['input'];
  victimCareer?: InputMaybe<Career>;
  where?: InputMaybe<KillHourFilterInput>;
};


export type QueryLiveEventArgs = {
  id: Scalars['ID']['input'];
};


export type QueryLiveEventsArgs = {
  from: Scalars['DateTime']['input'];
  kind?: InputMaybe<LiveEventKind>;
  to: Scalars['DateTime']['input'];
  where?: InputMaybe<LiveEventFilterInput>;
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


export type QueryRankedMonthArgs = {
  id?: InputMaybe<Scalars['ID']['input']>;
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
  /** The signed-in user's characters that are on the quest or have handed it in, by name. Needs a signed-in user with the game_accounts:read and character_data:read scopes. */
  readonly myCharacters?: Maybe<ReadonlyArray<CharacterQuest>>;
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
  /** War Journal entry (chapter) the quest is part of; null for none */
  readonly warJournalEntry?: Maybe<WarJournalEntry>;
  /** XP Reward */
  readonly xp: Scalars['UnsignedInt']['output'];
};


/** Info about a quest */
export type QuestMyCharactersArgs = {
  where?: InputMaybe<CharacterQuestFilterInput>;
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
  /** War Journal entry (chapter) the quest is part of; null for none */
  readonly warJournalEntryId?: InputMaybe<IdOperationFilterInput>;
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
  /** Matches played on the board */
  readonly matches: Scalars['UnsignedInt']['output'];
  /** Matches still to play to be ranked (0 once ranked) */
  readonly matchesNeeded: Scalars['UnsignedInt']['output'];
  /** Rank; 0 while not ranked yet */
  readonly rank: Scalars['UnsignedInt']['output'];
  /** Rating */
  readonly rating: Scalars['UnsignedInt']['output'];
  /** Rating type */
  readonly ratingType: RankedLeaderboardRatingType;
  /** Renown rank after last match in season */
  readonly renownRank: Scalars['UnsignedByte']['output'];
  /** Season ID, or the month's (RankedMonth) on a DEATHMATCH board */
  readonly seasonId: Scalars['ID']['output'];
  /** Wins */
  readonly wins: Scalars['UnsignedInt']['output'];
};

export type RankedLeaderboardRatingType =
  | 'DEATHMATCH'
  | 'RANKED_GROUP'
  | 'RANKED_SOLO';

/** A calendar month (UTC) of the Deathmatch leaderboard, ranked by the perpetual Deathmatch rating among the characters with 5 ranked matches that month */
export type RankedMonth = {
  readonly __typename?: 'RankedMonth';
  /** Whether this is the month in progress, whose ratings still change */
  readonly current: Scalars['Boolean']['output'];
  readonly end: Scalars['DateTime']['output'];
  /** Month ID */
  readonly id: Scalars['ID']['output'];
  /** The month's top 20 characters, by rank; the others are only shown to their own players (me.rankedLeaderboard) */
  readonly leaderboard: ReadonlyArray<RankedLeaderboardCharacter>;
  /** The ranked matches a character plays in the month to be ranked */
  readonly minimumMatches: Scalars['Int']['output'];
  /** The month's name, as "December 2026" */
  readonly name: Scalars['String']['output'];
  readonly start: Scalars['DateTime']['output'];
};

export type RankedSeason = {
  readonly __typename?: 'RankedSeason';
  readonly end: Scalars['DateTime']['output'];
  /** Season ID */
  readonly id: Scalars['ID']['output'];
  /** The board's top 20 characters, by rank; the others are only shown to their own players (me.rankedLeaderboard) */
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
  | 'DEATHMATCH'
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

/** A teammate and how many of a character's scenarios they were in */
export type ScenarioAlly = {
  readonly __typename?: 'ScenarioAlly';
  /** Character information, null if the character no longer exists */
  readonly character?: Maybe<Character>;
  /** Number of the scenarios */
  readonly count: Scalars['Int']['output'];
};

export type ScenarioEnabledType =
  | 'ALWAYS_ENABLED'
  | 'BY_COMMAND'
  | 'DEVELOPER'
  | 'DISABLED'
  | 'NORMAL';

/** A scenario started or ended. Both are logged when it ends, so its start can appear after newer entries */
export type ScenarioLogEntry = EventLogEntry & {
  readonly __typename?: 'ScenarioLogEntry';
  /** Unique identifier of the entry */
  readonly id: Scalars['ID']['output'];
  /** Destruction's points at the end; null when it started */
  readonly pointsDestruction?: Maybe<Scalars['UnsignedInt']['output']>;
  /** Order's points at the end; null when it started */
  readonly pointsOrder?: Maybe<Scalars['UnsignedInt']['output']>;
  /** Queue the match was made from */
  readonly queueType?: Maybe<ScenarioQueueType>;
  /** Realm that won, when it ended; none for a draw */
  readonly realm?: Maybe<Realm>;
  /** The scenario played */
  readonly scenario?: Maybe<Scenario>;
  /** The match's record with its scoreboard, if it was recorded */
  readonly scenarioRecord?: Maybe<ScenarioRecord>;
  /** Tier the match was played in */
  readonly tier?: Maybe<Scalars['Byte']['output']>;
  /** When it happened */
  readonly time: Scalars['DateTime']['output'];
  /** What happened */
  readonly type: EventLogType;
  /** Whether a team surrendered; null when it started */
  readonly wasSurrender?: Maybe<Scalars['Boolean']['output']>;
  /** Zone it happened in, if it happened in one */
  readonly zone?: Maybe<Zone>;
};

export type ScenarioQueueType =
  /** City Sieges */
  | 'CITY_SIEGE'
  /** Ranked 6v6 Deathmatch scenarios, of solos and groups from both realms */
  | 'DEATHMATCH'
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

/** A score on a scenario's scoreboard, as a character's side and the enemy had it */
export type ScenarioSide = {
  readonly __typename?: 'ScenarioSide';
  /** The most on the other side */
  readonly enemyBest: Scalars['Long']['output'];
  /** The most of the character's teammates, them left out */
  readonly teamBest: Scalars['Long']['output'];
  /** The character's side added up, them included */
  readonly teamTotal: Scalars['Long']['output'];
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

export type ShortOperationFilterInput = {
  readonly eq?: InputMaybe<Scalars['Short']['input']>;
  readonly gt?: InputMaybe<Scalars['Short']['input']>;
  readonly gte?: InputMaybe<Scalars['Short']['input']>;
  readonly in?: InputMaybe<ReadonlyArray<InputMaybe<Scalars['Short']['input']>>>;
  readonly lt?: InputMaybe<Scalars['Short']['input']>;
  readonly lte?: InputMaybe<Scalars['Short']['input']>;
  readonly neq?: InputMaybe<Scalars['Short']['input']>;
  readonly ngt?: InputMaybe<Scalars['Short']['input']>;
  readonly ngte?: InputMaybe<Scalars['Short']['input']>;
  readonly nin?: InputMaybe<ReadonlyArray<InputMaybe<Scalars['Short']['input']>>>;
  readonly nlt?: InputMaybe<Scalars['Short']['input']>;
  readonly nlte?: InputMaybe<Scalars['Short']['input']>;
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
  /** Scoreboard entries, for example scoreboardEntries: { some: { characterId: { eq: 1 } } } */
  readonly scoreboardEntries?: InputMaybe<ListFilterInputTypeOfSkirmishScoreboardEntryFilterInput>;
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

export type SkirmishScoreboardEntryFilterInput = {
  readonly and?: InputMaybe<ReadonlyArray<SkirmishScoreboardEntryFilterInput>>;
  /** Career */
  readonly career?: InputMaybe<CareerLineOperationFilterInput>;
  /** Character Id */
  readonly characterId?: InputMaybe<IdOperationFilterInput>;
  /** Guild Id */
  readonly guildId?: InputMaybe<IdOperationFilterInput>;
  /** Level */
  readonly level?: InputMaybe<UnsignedByteOperationFilterInput>;
  readonly or?: InputMaybe<ReadonlyArray<SkirmishScoreboardEntryFilterInput>>;
  /** Realm */
  readonly realm?: InputMaybe<RealmsOperationFilterInput>;
  /** Renown rank */
  readonly renownRank?: InputMaybe<UnsignedByteOperationFilterInput>;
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

/** One character's skirmish scoreboard entries added up */
export type SkirmishScoreboardTotals = {
  readonly __typename?: 'SkirmishScoreboardTotals';
  /** Damage */
  readonly damage: Scalars['Long']['output'];
  /** Damage received */
  readonly damageReceived: Scalars['Long']['output'];
  /** Death blows */
  readonly deathBlows: Scalars['Long']['output'];
  /** Deaths */
  readonly deaths: Scalars['Long']['output'];
  /** Healing */
  readonly healing: Scalars['Long']['output'];
  /** Healing of others */
  readonly healingOthers: Scalars['Long']['output'];
  /** Healing received */
  readonly healingReceived: Scalars['Long']['output'];
  /** Healing of self */
  readonly healingSelf: Scalars['Long']['output'];
  /** Kills */
  readonly kills: Scalars['Long']['output'];
  /** Damage prevented */
  readonly protection: Scalars['Long']['output'];
  /** Protection of others */
  readonly protectionOthers: Scalars['Long']['output'];
  /** Protection of self */
  readonly protectionSelf: Scalars['Long']['output'];
  /** Resurrections */
  readonly resurrectionsDone: Scalars['Long']['output'];
  /** Number of skirmishes the character has an entry in */
  readonly skirmishes: Scalars['Int']['output'];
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
  /**
   * The scoreboard entries of the character given as `characterId`, added up across all matching skirmishes. Null without `characterId`.
   * @deprecated Use Character.skirmishTotals instead
   */
  readonly characterScoreboardTotals?: Maybe<SkirmishScoreboardTotals>;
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

export type StatsOperationFilterInput = {
  readonly eq?: InputMaybe<Stat>;
  readonly in?: InputMaybe<ReadonlyArray<Stat>>;
  readonly neq?: InputMaybe<Stat>;
  readonly nin?: InputMaybe<ReadonlyArray<Stat>>;
};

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
  readonly tomeAchievementSubTypeId?: InputMaybe<IdOperationFilterInput>;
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
  /** The signed-in user's characters that have unlocked it, by name. Needs a signed-in user with the game_accounts:read and character_data:read scopes. */
  readonly myCharacters?: Maybe<ReadonlyArray<Character>>;
  readonly name: Scalars['String']['output'];
  readonly realm: Realm;
  readonly xp: Scalars['UnsignedInt']['output'];
};


export type TomeOfKnowledgeEntryMyCharactersArgs = {
  where?: InputMaybe<CharacterFilterInput>;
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

/** A connection to a list of items. */
export type TomeUnlocksConnection = {
  readonly __typename?: 'TomeUnlocksConnection';
  /** A list of edges. */
  readonly edges?: Maybe<ReadonlyArray<TomeUnlocksEdge>>;
  /** A flattened list of the nodes. */
  readonly nodes?: Maybe<ReadonlyArray<TomeOfKnowledgeEntry>>;
  /** Information to aid in pagination. */
  readonly pageInfo: PageInfo;
  /** Identifies the total count of items in the connection. */
  readonly totalCount: Scalars['Int']['output'];
};

/** An edge in a connection. */
export type TomeUnlocksEdge = {
  readonly __typename?: 'TomeUnlocksEdge';
  /** A cursor for use in pagination. */
  readonly cursor: Scalars['String']['output'];
  /** The item at the end of the edge. */
  readonly node: TomeOfKnowledgeEntry;
};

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

export type VendorItemFilterInput = {
  readonly and?: InputMaybe<ReadonlyArray<VendorItemFilterInput>>;
  /** Number of the item sold per purchase */
  readonly count?: InputMaybe<UnsignedShortOperationFilterInput>;
  /** The item sold */
  readonly item?: InputMaybe<ItemFilterInput>;
  readonly or?: InputMaybe<ReadonlyArray<VendorItemFilterInput>>;
  /** Cost in copper coins */
  readonly price?: InputMaybe<UnsignedIntOperationFilterInput>;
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

/** The signed-in user */
export type Viewer = {
  readonly __typename?: 'Viewer';
  /** One of the user's characters, with what only its owner may see; null if it isn't theirs. Needs the character_data:read scope too. */
  readonly character?: Maybe<OwnedCharacter>;
  /** The characters of all the user's game accounts on this server, in one list by name */
  readonly characters: ReadonlyArray<Character>;
  /** The user's game accounts on this server, in the order their account lists them, each with its characters by name */
  readonly gameAccounts: ReadonlyArray<GameAccount>;
  /** The items of all the user's characters, equipped, carried and banked, by name. Needs the character_data:read scope too. */
  readonly items: ReadonlyArray<OwnedItem>;
  /** The entries of the user's characters on a leaderboard, by rank, ranked or not: a month's Deathmatch board (this month's without an id), or a ranked season's board by its type. Its other entries are shown only if in its top ranks. */
  readonly rankedLeaderboard: ReadonlyArray<RankedLeaderboardCharacter>;
};


/** The signed-in user */
export type ViewerCharacterArgs = {
  id: Scalars['ID']['input'];
};


/** The signed-in user */
export type ViewerItemsArgs = {
  where?: InputMaybe<OwnedItemFilterInput>;
};


/** The signed-in user */
export type ViewerRankedLeaderboardArgs = {
  id?: InputMaybe<Scalars['ID']['input']>;
  type?: RankedLeaderboardRatingType;
};

/** Activities in a War Journal entry */
export type WarJournalActivity = {
  readonly __typename?: 'WarJournalActivity';
  readonly activityType: Scalars['String']['output'];
  readonly id: Scalars['ID']['output'];
  /** Map point the activity is: a landmark, chapter or war camp pin; null for none */
  readonly mapPoint?: Maybe<MapPoint>;
  /** Name of the activity */
  readonly name: Scalars['String']['output'];
  /** Objective the activity is: a public quest's (the public quest has the same id) or a battlefield objective; null for none */
  readonly objective?: Maybe<Objective>;
  /** Scenario the activity is; null for none */
  readonly scenario?: Maybe<Scenario>;
  readonly tasks: ReadonlyArray<WarJournalActivityTask>;
  readonly text: Scalars['String']['output'];
  readonly zone?: Maybe<Zone>;
};

/** Tasks in a War Journal activity */
export type WarJournalActivityTask = {
  readonly __typename?: 'WarJournalActivityTask';
  readonly name: Scalars['String']['output'];
  /** Stage (node index) of the activity's objective the task stands for; null for none */
  readonly stage?: Maybe<Scalars['Int']['output']>;
  readonly text: Scalars['String']['output'];
};

/** Entries in the War Journal */
export type WarJournalEntry = SearchContent & {
  readonly __typename?: 'WarJournalEntry';
  readonly activities: ReadonlyArray<WarJournalActivity>;
  readonly area?: Maybe<ZoneArea>;
  /** Creatures that are part of the entry (chapter) */
  readonly creatures: ReadonlyArray<Creature>;
  readonly id: Scalars['ID']['output'];
  /** Rewards for reaching the chapter's influence tiers. At each tier the player picks one of the rewards their career can use */
  readonly influenceRewards: ReadonlyArray<ChapterInfluenceReward>;
  readonly isRvR: Scalars['Boolean']['output'];
  readonly locationText?: Maybe<Scalars['String']['output']>;
  readonly name: Scalars['String']['output'];
  readonly npcName?: Maybe<Scalars['String']['output']>;
  /** Creatures npcName names, in order */
  readonly npcs: ReadonlyArray<Creature>;
  /** Quests that are part of the entry (chapter) */
  readonly quests: ReadonlyArray<Quest>;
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

/** A Zandri expedition started or ended */
export type ZandriExpeditionLogEntry = EventLogEntry & {
  readonly __typename?: 'ZandriExpeditionLogEntry';
  /** When the expedition started, the same in its start and end entries */
  readonly expeditionStart?: Maybe<Scalars['DateTime']['output']>;
  /** Unique identifier of the entry */
  readonly id: Scalars['ID']['output'];
  /** Destruction's points at the end; null when it started */
  readonly pointsDestruction?: Maybe<Scalars['UnsignedInt']['output']>;
  /** Order's points at the end; null when it started */
  readonly pointsOrder?: Maybe<Scalars['UnsignedInt']['output']>;
  /** Realm that won, when it ended; none if it closed without a winner */
  readonly realm?: Maybe<Realm>;
  /** When it happened */
  readonly time: Scalars['DateTime']['output'];
  /** What happened */
  readonly type: EventLogType;
  /** Zone it happened in, if it happened in one */
  readonly zone?: Maybe<Zone>;
};

export type Zone = SearchContent & {
  readonly __typename?: 'Zone';
  /** The areas of the zone */
  readonly areas: ReadonlyArray<ZoneArea>;
  /** Creatures in the zone */
  readonly creatureSpawns: ReadonlyArray<CreatureSpawn>;
  /** Game objects in the zone */
  readonly gameObjectSpawns: ReadonlyArray<GameObjectSpawn>;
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

/** A zone and the number of matching kills in it */
export type ZoneKillCount = {
  readonly __typename?: 'ZoneKillCount';
  /** Number of matching kills */
  readonly count: Scalars['Int']['output'];
  /** Zone information */
  readonly zone?: Maybe<Zone>;
  /** Zone Id */
  readonly zoneId: Scalars['ID']['output'];
};

/** An RvR zone locked or opened for capture. A pairing that locks or opens as a whole (tiers 1 to 3) has an entry for each of its zones */
export type ZoneLogEntry = EventLogEntry & {
  readonly __typename?: 'ZoneLogEntry';
  /** Unique identifier of the entry */
  readonly id: Scalars['ID']['output'];
  /** Realm that won the zone, when it locked; none for a draw or when it opened */
  readonly realm?: Maybe<Realm>;
  /** Region the zone's battlefront is in */
  readonly regionId?: Maybe<Scalars['ID']['output']>;
  /** Tier of the campaign the zone is in */
  readonly tier?: Maybe<Scalars['Byte']['output']>;
  /** When it happened */
  readonly time: Scalars['DateTime']['output'];
  /** What happened */
  readonly type: EventLogType;
  /** Zone it happened in, if it happened in one */
  readonly zone?: Maybe<Zone>;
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


export type GetItemCostsQuery = { readonly __typename?: 'Query', readonly items?: { readonly __typename?: 'ItemsConnection', readonly nodes?: ReadonlyArray<{ readonly __typename?: 'Item', readonly id: string, readonly soldByVendors?: { readonly __typename?: 'SoldByVendorsConnection', readonly totalCount: number, readonly nodes?: ReadonlyArray<{ readonly __typename?: 'VendorItem', readonly price: any, readonly count: any, readonly requiredItems: ReadonlyArray<{ readonly __typename?: 'VendorItemRequiredItem', readonly count: any, readonly item: { readonly __typename?: 'Item', readonly id: string, readonly name: string, readonly type: ItemType, readonly iconUrl: any } }>, readonly soldBy: ReadonlyArray<{ readonly __typename?: 'Creature', readonly id: string, readonly name: string, readonly realm?: Realm | null, readonly title?: string | null, readonly spawns: ReadonlyArray<{ readonly __typename?: 'CreatureSpawn', readonly zone: { readonly __typename?: 'Zone', readonly id: string, readonly name: string } }> }> }> | null } | null, readonly rewardedFromQuests?: { readonly __typename?: 'RewardedFromQuestsConnection', readonly totalCount: number, readonly nodes?: ReadonlyArray<{ readonly __typename?: 'Quest', readonly id: string, readonly name: string, readonly raceRestriction: ReadonlyArray<Race>, readonly careerRestriction: ReadonlyArray<Career>, readonly rewardsChoice: ReadonlyArray<{ readonly __typename?: 'QuestReward', readonly item: { readonly __typename?: 'Item', readonly id: string } }>, readonly rewardsGiven: ReadonlyArray<{ readonly __typename?: 'QuestReward', readonly item: { readonly __typename?: 'Item', readonly id: string } }>, readonly starterCreatures: ReadonlyArray<{ readonly __typename?: 'Creature', readonly realm?: Realm | null, readonly spawns: ReadonlyArray<{ readonly __typename?: 'CreatureSpawn', readonly zone: { readonly __typename?: 'Zone', readonly name: string } }> }> }> | null } | null, readonly rewardedFromChapters?: { readonly __typename?: 'RewardedFromChaptersConnection', readonly totalCount: number, readonly nodes?: ReadonlyArray<{ readonly __typename?: 'Chapter', readonly id: string, readonly name?: string | null }> | null } | null }> | null } | null };

export type GetPocketItemsQueryVariables = Exact<{
  first?: InputMaybe<Scalars['Int']['input']>;
  after?: InputMaybe<Scalars['String']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  usableByCareer?: InputMaybe<Career>;
  where?: InputMaybe<ItemFilterInput>;
}>;


export type GetPocketItemsQuery = { readonly __typename?: 'Query', readonly items?: { readonly __typename?: 'ItemsConnection', readonly totalCount: number, readonly pageInfo: { readonly __typename?: 'PageInfo', readonly hasNextPage: boolean, readonly hasPreviousPage: boolean, readonly startCursor?: string | null, readonly endCursor?: string | null }, readonly edges?: ReadonlyArray<{ readonly __typename?: 'ItemsEdge', readonly cursor: string, readonly node: { readonly __typename?: 'Item', readonly id: string, readonly name: string, readonly type: ItemType, readonly slot: EquipSlot, readonly rarity: ItemRarity, readonly armor: any, readonly dps: any, readonly speed: any, readonly levelRequirement: any, readonly renownRankRequirement: any, readonly itemLevel: any, readonly uniqueEquipped: boolean, readonly twoHanded: boolean, readonly careerRestriction: ReadonlyArray<Career>, readonly raceRestriction: ReadonlyArray<Race>, readonly iconUrl: any, readonly talismanSlots: any, readonly stats: ReadonlyArray<{ readonly __typename?: 'ItemStat', readonly stat: Stat, readonly value: any, readonly percentage: boolean }>, readonly itemSet?: { readonly __typename?: 'ItemSet', readonly id: string, readonly name: string } | null } }> | null, readonly nodes?: ReadonlyArray<{ readonly __typename?: 'Item', readonly id: string, readonly name: string, readonly type: ItemType, readonly slot: EquipSlot, readonly rarity: ItemRarity, readonly armor: any, readonly dps: any, readonly speed: any, readonly levelRequirement: any, readonly renownRankRequirement: any, readonly itemLevel: any, readonly uniqueEquipped: boolean, readonly twoHanded: boolean, readonly careerRestriction: ReadonlyArray<Career>, readonly raceRestriction: ReadonlyArray<Race>, readonly iconUrl: any, readonly talismanSlots: any, readonly stats: ReadonlyArray<{ readonly __typename?: 'ItemStat', readonly stat: Stat, readonly value: any, readonly percentage: boolean }>, readonly itemSet?: { readonly __typename?: 'ItemSet', readonly id: string, readonly name: string } | null }> | null } | null };

export type GetTalismansQueryVariables = Exact<{
  first?: InputMaybe<Scalars['Int']['input']>;
  after?: InputMaybe<Scalars['String']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  where?: InputMaybe<ItemFilterInput>;
}>;


export type GetTalismansQuery = { readonly __typename?: 'Query', readonly items?: { readonly __typename?: 'ItemsConnection', readonly totalCount: number, readonly pageInfo: { readonly __typename?: 'PageInfo', readonly hasNextPage: boolean, readonly hasPreviousPage: boolean, readonly startCursor?: string | null, readonly endCursor?: string | null }, readonly edges?: ReadonlyArray<{ readonly __typename?: 'ItemsEdge', readonly cursor: string, readonly node: { readonly __typename?: 'Item', readonly id: string, readonly name: string, readonly type: ItemType, readonly slot: EquipSlot, readonly rarity: ItemRarity, readonly armor: any, readonly dps: any, readonly speed: any, readonly levelRequirement: any, readonly renownRankRequirement: any, readonly itemLevel: any, readonly uniqueEquipped: boolean, readonly twoHanded: boolean, readonly careerRestriction: ReadonlyArray<Career>, readonly raceRestriction: ReadonlyArray<Race>, readonly iconUrl: any, readonly talismanSlots: any, readonly stats: ReadonlyArray<{ readonly __typename?: 'ItemStat', readonly stat: Stat, readonly value: any, readonly percentage: boolean }>, readonly itemSet?: { readonly __typename?: 'ItemSet', readonly id: string, readonly name: string } | null } }> | null, readonly nodes?: ReadonlyArray<{ readonly __typename?: 'Item', readonly id: string, readonly name: string, readonly type: ItemType, readonly slot: EquipSlot, readonly rarity: ItemRarity, readonly armor: any, readonly dps: any, readonly speed: any, readonly levelRequirement: any, readonly renownRankRequirement: any, readonly itemLevel: any, readonly uniqueEquipped: boolean, readonly twoHanded: boolean, readonly careerRestriction: ReadonlyArray<Career>, readonly raceRestriction: ReadonlyArray<Race>, readonly iconUrl: any, readonly talismanSlots: any, readonly stats: ReadonlyArray<{ readonly __typename?: 'ItemStat', readonly stat: Stat, readonly value: any, readonly percentage: boolean }>, readonly itemSet?: { readonly __typename?: 'ItemSet', readonly id: string, readonly name: string } | null }> | null } | null };


export const GetCharacterDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"GetCharacter"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"id"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"character"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"id"},"value":{"kind":"Variable","name":{"kind":"Name","value":"id"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"level"}},{"kind":"Field","name":{"kind":"Name","value":"renownRank"}},{"kind":"Field","name":{"kind":"Name","value":"career"}},{"kind":"Field","name":{"kind":"Name","value":"items"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"equipSlot"}},{"kind":"Field","name":{"kind":"Name","value":"item"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"description"}},{"kind":"Field","name":{"kind":"Name","value":"type"}},{"kind":"Field","name":{"kind":"Name","value":"slot"}},{"kind":"Field","name":{"kind":"Name","value":"rarity"}},{"kind":"Field","name":{"kind":"Name","value":"armor"}},{"kind":"Field","name":{"kind":"Name","value":"dps"}},{"kind":"Field","name":{"kind":"Name","value":"speed"}},{"kind":"Field","name":{"kind":"Name","value":"levelRequirement"}},{"kind":"Field","name":{"kind":"Name","value":"renownRankRequirement"}},{"kind":"Field","name":{"kind":"Name","value":"itemLevel"}},{"kind":"Field","name":{"kind":"Name","value":"uniqueEquipped"}},{"kind":"Field","name":{"kind":"Name","value":"twoHanded"}},{"kind":"Field","name":{"kind":"Name","value":"stats"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"stat"}},{"kind":"Field","name":{"kind":"Name","value":"value"}},{"kind":"Field","name":{"kind":"Name","value":"percentage"}}]}},{"kind":"Field","name":{"kind":"Name","value":"careerRestriction"}},{"kind":"Field","name":{"kind":"Name","value":"raceRestriction"}},{"kind":"Field","name":{"kind":"Name","value":"iconUrl"}},{"kind":"Field","name":{"kind":"Name","value":"talismanSlots"}},{"kind":"Field","name":{"kind":"Name","value":"itemSet"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"bonuses"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"itemsRequired"}},{"kind":"Field","name":{"kind":"Name","value":"bonus"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"__typename"}},{"kind":"InlineFragment","typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"ItemStat"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"stat"}},{"kind":"Field","name":{"kind":"Name","value":"value"}},{"kind":"Field","name":{"kind":"Name","value":"percentage"}}]}},{"kind":"InlineFragment","typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Ability"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"description"}}]}}]}}]}}]}},{"kind":"Field","name":{"kind":"Name","value":"abilities"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"name"}}]}},{"kind":"Field","name":{"kind":"Name","value":"buffs"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"name"}}]}}]}},{"kind":"Field","name":{"kind":"Name","value":"talismans"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"description"}},{"kind":"Field","name":{"kind":"Name","value":"type"}},{"kind":"Field","name":{"kind":"Name","value":"slot"}},{"kind":"Field","name":{"kind":"Name","value":"rarity"}},{"kind":"Field","name":{"kind":"Name","value":"armor"}},{"kind":"Field","name":{"kind":"Name","value":"dps"}},{"kind":"Field","name":{"kind":"Name","value":"speed"}},{"kind":"Field","name":{"kind":"Name","value":"levelRequirement"}},{"kind":"Field","name":{"kind":"Name","value":"renownRankRequirement"}},{"kind":"Field","name":{"kind":"Name","value":"itemLevel"}},{"kind":"Field","name":{"kind":"Name","value":"uniqueEquipped"}},{"kind":"Field","name":{"kind":"Name","value":"twoHanded"}},{"kind":"Field","name":{"kind":"Name","value":"stats"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"stat"}},{"kind":"Field","name":{"kind":"Name","value":"value"}},{"kind":"Field","name":{"kind":"Name","value":"percentage"}}]}},{"kind":"Field","name":{"kind":"Name","value":"careerRestriction"}},{"kind":"Field","name":{"kind":"Name","value":"raceRestriction"}},{"kind":"Field","name":{"kind":"Name","value":"iconUrl"}},{"kind":"Field","name":{"kind":"Name","value":"talismanSlots"}},{"kind":"Field","name":{"kind":"Name","value":"itemSet"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"bonuses"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"itemsRequired"}},{"kind":"Field","name":{"kind":"Name","value":"bonus"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"__typename"}},{"kind":"InlineFragment","typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"ItemStat"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"stat"}},{"kind":"Field","name":{"kind":"Name","value":"value"}},{"kind":"Field","name":{"kind":"Name","value":"percentage"}}]}},{"kind":"InlineFragment","typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Ability"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"description"}}]}}]}}]}}]}}]}}]}}]}}]}}]} as unknown as DocumentNode<GetCharacterQuery, GetCharacterQueryVariables>;
export const GetCharactersDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"GetCharacters"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"name"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"characters"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"where"},"value":{"kind":"ObjectValue","fields":[{"kind":"ObjectField","name":{"kind":"Name","value":"name"},"value":{"kind":"ObjectValue","fields":[{"kind":"ObjectField","name":{"kind":"Name","value":"eq"},"value":{"kind":"Variable","name":{"kind":"Name","value":"name"}}}]}}]}},{"kind":"Argument","name":{"kind":"Name","value":"first"},"value":{"kind":"IntValue","value":"10"}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"edges"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"node"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"career"}},{"kind":"Field","name":{"kind":"Name","value":"level"}},{"kind":"Field","name":{"kind":"Name","value":"renownRank"}}]}}]}}]}}]}}]} as unknown as DocumentNode<GetCharactersQuery, GetCharactersQueryVariables>;
export const GetItemDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"GetItem"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"id"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"item"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"id"},"value":{"kind":"Variable","name":{"kind":"Name","value":"id"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"description"}},{"kind":"Field","name":{"kind":"Name","value":"type"}},{"kind":"Field","name":{"kind":"Name","value":"slot"}},{"kind":"Field","name":{"kind":"Name","value":"rarity"}},{"kind":"Field","name":{"kind":"Name","value":"armor"}},{"kind":"Field","name":{"kind":"Name","value":"dps"}},{"kind":"Field","name":{"kind":"Name","value":"speed"}},{"kind":"Field","name":{"kind":"Name","value":"levelRequirement"}},{"kind":"Field","name":{"kind":"Name","value":"renownRankRequirement"}},{"kind":"Field","name":{"kind":"Name","value":"itemLevel"}},{"kind":"Field","name":{"kind":"Name","value":"uniqueEquipped"}},{"kind":"Field","name":{"kind":"Name","value":"twoHanded"}},{"kind":"Field","name":{"kind":"Name","value":"stats"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"stat"}},{"kind":"Field","name":{"kind":"Name","value":"value"}},{"kind":"Field","name":{"kind":"Name","value":"percentage"}}]}},{"kind":"Field","name":{"kind":"Name","value":"careerRestriction"}},{"kind":"Field","name":{"kind":"Name","value":"raceRestriction"}},{"kind":"Field","name":{"kind":"Name","value":"iconUrl"}},{"kind":"Field","name":{"kind":"Name","value":"talismanSlots"}},{"kind":"Field","name":{"kind":"Name","value":"itemSet"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"bonuses"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"itemsRequired"}},{"kind":"Field","name":{"kind":"Name","value":"bonus"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"__typename"}},{"kind":"InlineFragment","typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"ItemStat"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"stat"}},{"kind":"Field","name":{"kind":"Name","value":"value"}},{"kind":"Field","name":{"kind":"Name","value":"percentage"}}]}},{"kind":"InlineFragment","typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Ability"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"description"}}]}}]}}]}}]}},{"kind":"Field","name":{"kind":"Name","value":"abilities"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"description"}}]}},{"kind":"Field","name":{"kind":"Name","value":"buffs"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"description"}}]}}]}}]}}]} as unknown as DocumentNode<GetItemQuery, GetItemQueryVariables>;
export const GetItemCostsDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"GetItemCosts"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"ids"}},"type":{"kind":"NonNullType","type":{"kind":"ListType","type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"first"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"Int"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"items"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"where"},"value":{"kind":"ObjectValue","fields":[{"kind":"ObjectField","name":{"kind":"Name","value":"id"},"value":{"kind":"ObjectValue","fields":[{"kind":"ObjectField","name":{"kind":"Name","value":"in"},"value":{"kind":"Variable","name":{"kind":"Name","value":"ids"}}}]}}]}},{"kind":"Argument","name":{"kind":"Name","value":"first"},"value":{"kind":"Variable","name":{"kind":"Name","value":"first"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"nodes"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"soldByVendors"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"first"},"value":{"kind":"IntValue","value":"6"}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"totalCount"}},{"kind":"Field","name":{"kind":"Name","value":"nodes"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"price"}},{"kind":"Field","name":{"kind":"Name","value":"count"}},{"kind":"Field","name":{"kind":"Name","value":"requiredItems"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"count"}},{"kind":"Field","name":{"kind":"Name","value":"item"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"type"}},{"kind":"Field","name":{"kind":"Name","value":"iconUrl"}}]}}]}},{"kind":"Field","name":{"kind":"Name","value":"soldBy"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"realm"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"spawns"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"zone"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}}]}}]}}]}}]}}]}},{"kind":"Field","name":{"kind":"Name","value":"rewardedFromQuests"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"first"},"value":{"kind":"IntValue","value":"4"}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"totalCount"}},{"kind":"Field","name":{"kind":"Name","value":"nodes"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"raceRestriction"}},{"kind":"Field","name":{"kind":"Name","value":"careerRestriction"}},{"kind":"Field","name":{"kind":"Name","value":"rewardsChoice"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"item"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}}]}}]}},{"kind":"Field","name":{"kind":"Name","value":"rewardsGiven"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"item"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}}]}}]}},{"kind":"Field","name":{"kind":"Name","value":"starterCreatures"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"realm"}},{"kind":"Field","name":{"kind":"Name","value":"spawns"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"zone"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"name"}}]}}]}}]}}]}}]}},{"kind":"Field","name":{"kind":"Name","value":"rewardedFromChapters"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"first"},"value":{"kind":"IntValue","value":"4"}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"totalCount"}},{"kind":"Field","name":{"kind":"Name","value":"nodes"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}}]}}]}}]}}]}}]}}]} as unknown as DocumentNode<GetItemCostsQuery, GetItemCostsQueryVariables>;
export const GetPocketItemsDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"GetPocketItems"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"first"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"Int"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"after"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"last"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"Int"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"before"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"usableByCareer"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"Career"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"where"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"ItemFilterInput"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"items"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"where"},"value":{"kind":"Variable","name":{"kind":"Name","value":"where"}}},{"kind":"Argument","name":{"kind":"Name","value":"usableByCareer"},"value":{"kind":"Variable","name":{"kind":"Name","value":"usableByCareer"}}},{"kind":"Argument","name":{"kind":"Name","value":"first"},"value":{"kind":"Variable","name":{"kind":"Name","value":"first"}}},{"kind":"Argument","name":{"kind":"Name","value":"after"},"value":{"kind":"Variable","name":{"kind":"Name","value":"after"}}},{"kind":"Argument","name":{"kind":"Name","value":"last"},"value":{"kind":"Variable","name":{"kind":"Name","value":"last"}}},{"kind":"Argument","name":{"kind":"Name","value":"before"},"value":{"kind":"Variable","name":{"kind":"Name","value":"before"}}},{"kind":"Argument","name":{"kind":"Name","value":"order"},"value":{"kind":"ListValue","values":[{"kind":"ObjectValue","fields":[{"kind":"ObjectField","name":{"kind":"Name","value":"rarity"},"value":{"kind":"EnumValue","value":"DESC"}}]},{"kind":"ObjectValue","fields":[{"kind":"ObjectField","name":{"kind":"Name","value":"itemLevel"},"value":{"kind":"EnumValue","value":"DESC"}}]},{"kind":"ObjectValue","fields":[{"kind":"ObjectField","name":{"kind":"Name","value":"dps"},"value":{"kind":"EnumValue","value":"DESC"}}]},{"kind":"ObjectValue","fields":[{"kind":"ObjectField","name":{"kind":"Name","value":"name"},"value":{"kind":"EnumValue","value":"ASC"}}]}]}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"pageInfo"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"hasNextPage"}},{"kind":"Field","name":{"kind":"Name","value":"hasPreviousPage"}},{"kind":"Field","name":{"kind":"Name","value":"startCursor"}},{"kind":"Field","name":{"kind":"Name","value":"endCursor"}}]}},{"kind":"Field","name":{"kind":"Name","value":"edges"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"cursor"}},{"kind":"Field","name":{"kind":"Name","value":"node"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"type"}},{"kind":"Field","name":{"kind":"Name","value":"slot"}},{"kind":"Field","name":{"kind":"Name","value":"rarity"}},{"kind":"Field","name":{"kind":"Name","value":"armor"}},{"kind":"Field","name":{"kind":"Name","value":"dps"}},{"kind":"Field","name":{"kind":"Name","value":"speed"}},{"kind":"Field","name":{"kind":"Name","value":"levelRequirement"}},{"kind":"Field","name":{"kind":"Name","value":"renownRankRequirement"}},{"kind":"Field","name":{"kind":"Name","value":"itemLevel"}},{"kind":"Field","name":{"kind":"Name","value":"uniqueEquipped"}},{"kind":"Field","name":{"kind":"Name","value":"twoHanded"}},{"kind":"Field","name":{"kind":"Name","value":"stats"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"stat"}},{"kind":"Field","name":{"kind":"Name","value":"value"}},{"kind":"Field","name":{"kind":"Name","value":"percentage"}}]}},{"kind":"Field","name":{"kind":"Name","value":"careerRestriction"}},{"kind":"Field","name":{"kind":"Name","value":"raceRestriction"}},{"kind":"Field","name":{"kind":"Name","value":"iconUrl"}},{"kind":"Field","name":{"kind":"Name","value":"talismanSlots"}},{"kind":"Field","name":{"kind":"Name","value":"itemSet"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}}]}}]}}]}},{"kind":"Field","name":{"kind":"Name","value":"nodes"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"type"}},{"kind":"Field","name":{"kind":"Name","value":"slot"}},{"kind":"Field","name":{"kind":"Name","value":"rarity"}},{"kind":"Field","name":{"kind":"Name","value":"armor"}},{"kind":"Field","name":{"kind":"Name","value":"dps"}},{"kind":"Field","name":{"kind":"Name","value":"speed"}},{"kind":"Field","name":{"kind":"Name","value":"levelRequirement"}},{"kind":"Field","name":{"kind":"Name","value":"renownRankRequirement"}},{"kind":"Field","name":{"kind":"Name","value":"itemLevel"}},{"kind":"Field","name":{"kind":"Name","value":"uniqueEquipped"}},{"kind":"Field","name":{"kind":"Name","value":"twoHanded"}},{"kind":"Field","name":{"kind":"Name","value":"stats"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"stat"}},{"kind":"Field","name":{"kind":"Name","value":"value"}},{"kind":"Field","name":{"kind":"Name","value":"percentage"}}]}},{"kind":"Field","name":{"kind":"Name","value":"careerRestriction"}},{"kind":"Field","name":{"kind":"Name","value":"raceRestriction"}},{"kind":"Field","name":{"kind":"Name","value":"iconUrl"}},{"kind":"Field","name":{"kind":"Name","value":"talismanSlots"}},{"kind":"Field","name":{"kind":"Name","value":"itemSet"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}}]}}]}},{"kind":"Field","name":{"kind":"Name","value":"totalCount"}}]}}]}}]} as unknown as DocumentNode<GetPocketItemsQuery, GetPocketItemsQueryVariables>;
export const GetTalismansDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"GetTalismans"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"first"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"Int"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"after"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"last"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"Int"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"before"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"where"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"ItemFilterInput"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"items"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"where"},"value":{"kind":"Variable","name":{"kind":"Name","value":"where"}}},{"kind":"Argument","name":{"kind":"Name","value":"first"},"value":{"kind":"Variable","name":{"kind":"Name","value":"first"}}},{"kind":"Argument","name":{"kind":"Name","value":"after"},"value":{"kind":"Variable","name":{"kind":"Name","value":"after"}}},{"kind":"Argument","name":{"kind":"Name","value":"last"},"value":{"kind":"Variable","name":{"kind":"Name","value":"last"}}},{"kind":"Argument","name":{"kind":"Name","value":"before"},"value":{"kind":"Variable","name":{"kind":"Name","value":"before"}}},{"kind":"Argument","name":{"kind":"Name","value":"order"},"value":{"kind":"ListValue","values":[{"kind":"ObjectValue","fields":[{"kind":"ObjectField","name":{"kind":"Name","value":"rarity"},"value":{"kind":"EnumValue","value":"DESC"}}]},{"kind":"ObjectValue","fields":[{"kind":"ObjectField","name":{"kind":"Name","value":"itemLevel"},"value":{"kind":"EnumValue","value":"DESC"}}]},{"kind":"ObjectValue","fields":[{"kind":"ObjectField","name":{"kind":"Name","value":"dps"},"value":{"kind":"EnumValue","value":"DESC"}}]},{"kind":"ObjectValue","fields":[{"kind":"ObjectField","name":{"kind":"Name","value":"name"},"value":{"kind":"EnumValue","value":"ASC"}}]}]}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"pageInfo"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"hasNextPage"}},{"kind":"Field","name":{"kind":"Name","value":"hasPreviousPage"}},{"kind":"Field","name":{"kind":"Name","value":"startCursor"}},{"kind":"Field","name":{"kind":"Name","value":"endCursor"}}]}},{"kind":"Field","name":{"kind":"Name","value":"edges"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"cursor"}},{"kind":"Field","name":{"kind":"Name","value":"node"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"type"}},{"kind":"Field","name":{"kind":"Name","value":"slot"}},{"kind":"Field","name":{"kind":"Name","value":"rarity"}},{"kind":"Field","name":{"kind":"Name","value":"armor"}},{"kind":"Field","name":{"kind":"Name","value":"dps"}},{"kind":"Field","name":{"kind":"Name","value":"speed"}},{"kind":"Field","name":{"kind":"Name","value":"levelRequirement"}},{"kind":"Field","name":{"kind":"Name","value":"renownRankRequirement"}},{"kind":"Field","name":{"kind":"Name","value":"itemLevel"}},{"kind":"Field","name":{"kind":"Name","value":"uniqueEquipped"}},{"kind":"Field","name":{"kind":"Name","value":"twoHanded"}},{"kind":"Field","name":{"kind":"Name","value":"stats"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"stat"}},{"kind":"Field","name":{"kind":"Name","value":"value"}},{"kind":"Field","name":{"kind":"Name","value":"percentage"}}]}},{"kind":"Field","name":{"kind":"Name","value":"careerRestriction"}},{"kind":"Field","name":{"kind":"Name","value":"raceRestriction"}},{"kind":"Field","name":{"kind":"Name","value":"iconUrl"}},{"kind":"Field","name":{"kind":"Name","value":"talismanSlots"}},{"kind":"Field","name":{"kind":"Name","value":"itemSet"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}}]}}]}}]}},{"kind":"Field","name":{"kind":"Name","value":"nodes"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"type"}},{"kind":"Field","name":{"kind":"Name","value":"slot"}},{"kind":"Field","name":{"kind":"Name","value":"rarity"}},{"kind":"Field","name":{"kind":"Name","value":"armor"}},{"kind":"Field","name":{"kind":"Name","value":"dps"}},{"kind":"Field","name":{"kind":"Name","value":"speed"}},{"kind":"Field","name":{"kind":"Name","value":"levelRequirement"}},{"kind":"Field","name":{"kind":"Name","value":"renownRankRequirement"}},{"kind":"Field","name":{"kind":"Name","value":"itemLevel"}},{"kind":"Field","name":{"kind":"Name","value":"uniqueEquipped"}},{"kind":"Field","name":{"kind":"Name","value":"twoHanded"}},{"kind":"Field","name":{"kind":"Name","value":"stats"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"stat"}},{"kind":"Field","name":{"kind":"Name","value":"value"}},{"kind":"Field","name":{"kind":"Name","value":"percentage"}}]}},{"kind":"Field","name":{"kind":"Name","value":"careerRestriction"}},{"kind":"Field","name":{"kind":"Name","value":"raceRestriction"}},{"kind":"Field","name":{"kind":"Name","value":"iconUrl"}},{"kind":"Field","name":{"kind":"Name","value":"talismanSlots"}},{"kind":"Field","name":{"kind":"Name","value":"itemSet"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}}]}}]}},{"kind":"Field","name":{"kind":"Name","value":"totalCount"}}]}}]}}]} as unknown as DocumentNode<GetTalismansQuery, GetTalismansQueryVariables>;