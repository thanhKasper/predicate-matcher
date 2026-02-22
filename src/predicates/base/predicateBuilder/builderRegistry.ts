import { AndPredicateBuilder } from "../../andPredicate/AndPredicateBuilder";
import { EqualPredicateBuilder } from "../../equalPredicate/EqualPredicateBuilder";
import { LessThanPredicateBuilder } from "../../lessThanPredicate/LessThanPredicateBuilder";
import { EPredicateIdentifier } from "../TPredicate";
import { IPredicateBuilder } from "./IPredicateBuilder";

export const createBuilderRegistry = <T>(): Record<
  EPredicateIdentifier,
  IPredicateBuilder<T>
> => ({
  [EPredicateIdentifier.EQUAL]: new EqualPredicateBuilder(),
  [EPredicateIdentifier.AND]: new AndPredicateBuilder(),
  [EPredicateIdentifier.LESS_THAN]: new LessThanPredicateBuilder(),
});
