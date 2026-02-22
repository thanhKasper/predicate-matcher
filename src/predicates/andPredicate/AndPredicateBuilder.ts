import { IPredicateComparison } from "../base/IPredicateComparison";
import { createBuilderRegistry } from "../base/predicateBuilder/builderRegistry";
import { IPredicateBuilder } from "../base/predicateBuilder/IPredicateBuilder";
import { getPredicateIdentifier } from "../base/predicateBuilder/utils";
import { EPredicateIdentifier, TPredicate } from "../base/TPredicate";
import { AndPredicateComparison } from "./AndPredicateComparison";

export class AndPredicateBuilder<T> implements IPredicateBuilder<T> {
  build(
    predicate: TPredicate<TPredicate[], EPredicateIdentifier.AND>,
  ): IPredicateComparison<T> {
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
