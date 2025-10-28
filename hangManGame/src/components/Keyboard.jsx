import { useEffect } from "react";
import React from "react";

/** Keyboard component
 * shows letters in 3 rows in qwerty format.
 */

export default function Keyboard(){

    const firstRow = ["q", "w", "e", "r", "t", "y", "u", "i", "o", "p"];
    const secondRow = ["a", "s", "d", "f", "g", "h", "j", "k", "l"];
    const thirdRow = ["z", "x", "c", "v", "b", "n", "m"];



    return(
        <>
            <div>
                {firstRow.map((key) => (<button key={key}> {key.toUpperCase()}</button>))}
            </div>
            <div>
                {secondRow.map((key) => (<button key={key}> {key.toUpperCase()}</button>))}
            </div>
            <div>
                {thirdRow.map((key) => (<button key={key}> {key.toUpperCase()}</button>))}
            </div>
        </>
    )
}