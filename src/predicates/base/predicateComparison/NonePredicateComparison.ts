import { IPredicateComparison } from "./IPredicateComparison";
import { EPredicateIdentifier } from "../TPredicate";

export class NonePredicateComparison<T> extends IPredicateComparison<T> {
  protected predicateIdentifier: EPredicateIdentifier = "empty";
  public validate(content: unknown): boolean {
    return true;
  }
}
