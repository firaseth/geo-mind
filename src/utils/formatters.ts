/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * Formats a rating number for display.
 */
export const formatRating = (rating?: number): string => {
  if (!rating) return 'N/A';
  return rating.toFixed(1);
};

/**
 * Truncates text with an ellipsis.
 */
export const truncateText = (text: string, length: number): string => {
  if (text.length <= length) return text;
  return text.slice(0, length).trim() + '...';
};

/**
 * Generates a Google Maps search URL for a place.
 */
export const getMapsUrl = (name: string, address: string): string => {
  const query = encodeURIComponent(`${name} ${address}`);
  return `https://www.google.com/maps/search/?api=1&query=${query}`;
};

/**
 * Generates a Google Maps direction URL for a place.
 */
export const getDirectionsUrl = (address: string): string => {
  const query = encodeURIComponent(address);
  return `https://www.google.com/maps/dir/?api=1&destination=${query}`;
};
