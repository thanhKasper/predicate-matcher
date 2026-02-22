import { EPredicateIdentifier, TUnionPredicate } from "../base/TPredicate";

export type TAndPredicate<T> = {
  [EPredicateIdentifier.AND]: TUnionPredicate<T>[];
};
