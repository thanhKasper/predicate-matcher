import { IPredicateComparison } from "./IPredicateComparison";
import { EPredicateIdentifier } from "../TPredicate";

export class NonePredicateComparison<T> extends IPredicateComparison<T> {
  protected predicateIdentifier: EPredicateIdentifier =
    EPredicateIdentifier.EMPTY;
  public validate(content: unknown): boolean {
    return true;
  }
}
