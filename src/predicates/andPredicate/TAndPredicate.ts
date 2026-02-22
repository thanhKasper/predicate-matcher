import { EPredicateIdentifier, TPredicate } from "../base/TPredicate";

export type TAndPredicate<T> = TPredicate<
  TPredicate[],
  EPredicateIdentifier.AND
>;
