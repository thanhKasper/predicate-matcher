import {
  EPredicateIdentifier,
  TPredicate
} from "../base/TPredicate";

export type TEqualPredicate<TComparisonType> = TPredicate<
  TComparisonType,
  EPredicateIdentifier.EQUAL
>;
