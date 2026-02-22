import { EPredicateIdentifier, TPredicate } from "../TPredicate";

export function getPredicateIdentifier(
  predicate: TPredicate,
): EPredicateIdentifier {
  return Object.keys(predicate)[0] as EPredicateIdentifier;
}

export function isLeafPredicate(predicate: TPredicate): boolean {
  return Array.isArray(predicate[getPredicateIdentifier(predicate)]);
}
