import { EPredicateIdentifier, TPredicate } from "../TPredicate";

export function getPredicateIdentifier(
  predicate: TPredicate,
): EPredicateIdentifier {
  return Object.keys(predicate)[0] as EPredicateIdentifier;
}

export function getPredicateContent<TValueType>(
  predicate: TPredicate<TValueType>,
) {
  return predicate[getPredicateIdentifier(predicate)];
}
