import { EPredicateIdentifier } from "./TPredicate";

export abstract class IPredicateComparison<T> {
  protected predicateIdentifier: EPredicateIdentifier;

  constructor(predicateIdentifier: EPredicateIdentifier) {
    this.predicateIdentifier = predicateIdentifier;
  }

  public abstract validate(content: T): boolean;
}
