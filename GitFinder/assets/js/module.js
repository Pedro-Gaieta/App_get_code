/**
 * @license MIT
 * @author pedrogaieta <pedrogaieta123@gmail.com>
 * @copyright pedrogaieta 2025
 */


'use strict';

export const numberTokilo = function (numero) {
    const numstrg = String(numero);
    if (numstrg.length < 3) {

        return numstrg;

    } else if (numstrg.length > 4 && numstrg.length < 5) {

        return `${numstrg.slice(0, -3)}.${numero.slice(-3, -2)}k`;

    } else if (numstrg.length == 6) {

        return `${numstrg.slice(0, -3)}k`;

    } else {
        
        return `${numstrg.slice(0, -6)}M`;
    }
}