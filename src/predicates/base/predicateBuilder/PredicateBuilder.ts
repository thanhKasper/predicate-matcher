import { IPredicateComparison } from "../IPredicateComparison";
import { TPredicate, EPredicateIdentifier } from "../TPredicate";
import { createBuilderRegistry } from "./builderRegistry";
import { IPredicateBuilder } from "./IPredicateBuilder";

export class PredicateBuilder<T> implements IPredicateBuilder<T> {
  build(predicate: TPredicate<T>): IPredicateComparison<T> {
    return createBuilderRegistry<T>()[
      this.getCurrentPredicateIdentifier(predicate)
    ].build(predicate);
  }
  getCurrentPredicateIdentifier(
    predicate: TPredicate<T>,
  ): EPredicateIdentifier {
    return Object.keys(predicate)[0] as EPredicateIdentifier;
  }
  isLeafPredicate(predicate: TPredicate<T>): boolean {
    return Array.isArray(
      predicate[this.getCurrentPredicateIdentifier(predicate)],
    );
  }
}
