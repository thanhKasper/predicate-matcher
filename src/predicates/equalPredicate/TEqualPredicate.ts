import { EPredicateIdentifier, TPredicate } from "../base/TPredicate";

export type TEqualPredicate<TComparisonType = unknown> = TPredicate<
  TComparisonType,
  EPredicateIdentifier.EQUAL
>;
