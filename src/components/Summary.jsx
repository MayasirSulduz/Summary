import { useState } from "react";

function Summary() {
    return (
        <div className="h-screen flex justify-center items-center ">
            <div className="flex justify-content center w-3/4 h-1/2 ">
                <div className="bg-white w-full h-full border rounded-3xl flex items-center justify-center">
                    <div className="flex justify-start w-3/4 h-full ">
                        <div className="bg-blue-500 w-full h-full rounded-3xl flex items-center justify-center">
                        </div>
                    </div>
                </div>

            </div>
        </ div>
    );
}

export default Summary;