import { IPredicateComparison } from "./base/IPredicateComparison";
import { PredicateBuilder } from "./base/predicateBuilder/PredicateBuilder";
import { TUnionPredicate } from "./base/TPredicate";

export const matchesPredicate = <T>(
  content: T,
  predicate: TUnionPredicate<T>,
) => {
  const predicateComparison: IPredicateComparison<T> =
    new PredicateBuilder().build(predicate);

  return predicateComparison.validate(content);
};
