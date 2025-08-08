import React from "react";

const Controller = ({ onClickButton }) => {

    const buttonValue = [-100, -100, -1, 1, 10, 100]

    return (
        <div>
            {buttonValue.map((btn, i) => {
                <button key={i} onClick={()=>onClickButton}>{btn > 0 ? `+${btn}` : btn}</button>
            })}
            <button>-100</button>
        </div>
    )
}
export default Controller;