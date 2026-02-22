import { IPredicateComparison } from "../IPredicateComparison";
import { TPredicate } from "../TPredicate";
import { createBuilderRegistry } from "./builderRegistry";
import { IPredicateBuilder } from "./IPredicateBuilder";
import { getPredicateIdentifier } from "./utils";

export class PredicateBuilder<T> implements IPredicateBuilder<T> {
  build(predicate: TPredicate): IPredicateComparison<T> {
    return createBuilderRegistry<T>()[getPredicateIdentifier(predicate)].build(
      predicate,
    );
  }
}
