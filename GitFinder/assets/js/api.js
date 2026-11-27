/**
 * @license MIT
 * @author PEDROGAIETA <pedrogaieta123@gmail.com>
 * @copyright pedrogaieta 2025
 */


'use strict';
/**
 * Parametros da função
 * @param {*} url 
 * @param {*} successCallback 
 * @param {*} errorCallback 
 */


export async function fetchData(url, successCallback, errorCallback) {
    try {
        const response = await fetch(url);

        if (!response.ok) {
            const error = await response.json();
            if (errorCallback) errorCallback(error);
            return;
        }

        const data = await response.json();
        successCallback(data);

    } catch (error) {
        console.error("Erro na API:", error);

        if (errorCallback) {
            errorCallback(error);
        }
    }
}

fetch("https://api.github.com/rate_limit")
  .then(res => res.json())
  .then(data => console.log(data.resources.core));