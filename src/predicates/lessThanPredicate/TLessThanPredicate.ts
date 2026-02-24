import { EPredicateIdentifier, TPredicate } from "../base/TPredicate";

export type TLessThanPredicate<TComparisonType = unknown> = TPredicate<
  TComparisonType,
  "lessThan"
>;
