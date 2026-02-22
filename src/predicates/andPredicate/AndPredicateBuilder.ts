import { IPredicateComparison } from "../base/IPredicateComparison";
import { createBuilderRegistry } from "../base/predicateBuilder/builderRegistry";
import { IPredicateBuilder } from "../base/predicateBuilder/IPredicateBuilder";
import { getPredicateIdentifier } from "../base/predicateBuilder/utils";
import { AndPredicateComparison } from "./AndPredicateComparison";
import { TAndPredicate } from "./TAndPredicate";

export class AndPredicateBuilder<T> implements IPredicateBuilder<T> {
  build(predicate: TAndPredicate<T>): IPredicateComparison<T> {
    const builderRegistry = createBuilderRegistry();
    const andPredicateComparison = new AndPredicateComparison();
    const predicates = predicate.and ?? [];

    for (const predicate of predicates) {
      const childrenBuilder =
        builderRegistry[getPredicateIdentifier(predicate)];
      const childPredicateComparison = childrenBuilder.build(predicate);
      andPredicateComparison.addPredicate(childPredicateComparison);
    }

    return andPredicateComparison;
  }
}
