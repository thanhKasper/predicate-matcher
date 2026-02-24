import { IPredicateComparison } from "./base/predicateComparison/IPredicateComparison";
import { PredicateTreeConstruct } from "./base/PredicateTreeConstruct";
import { TUnionPredicate } from "./base/TPredicate";

export const matchesPredicate = <T>(
  content: T,
  predicate: TUnionPredicate<T>,
) => {
  const predicateComparison: IPredicateComparison<T> =
    new PredicateTreeConstruct().buildTree(predicate);

  return predicateComparison.validate(content);
};
