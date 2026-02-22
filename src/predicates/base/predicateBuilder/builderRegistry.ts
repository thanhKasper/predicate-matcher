import { EqualPredicateBuilder } from "../../equalPredicate/EqualPredicateBuilder";
import { EPredicateIdentifier } from "../TPredicate";
import { IPredicateBuilder } from "./IPredicateBuilder";

export const createBuilderRegistry = <T>(): Record<
  string,
  IPredicateBuilder<T>
> => ({
  [EPredicateIdentifier.EQUAL]: new EqualPredicateBuilder(),
});
