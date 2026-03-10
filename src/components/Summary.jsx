import { useState } from "react";

function Summary() {
    return (
        <div className="h-screen flex justify-center items-center ">
            <div className="flex justify-content center w-3/4 h-1/2 ">
                {/* <div className="bg-white w-full h-full border rounded-3xl flex items-center justify-center">
                    <div className="flex justify-start w-3/4 h-full ">
                        <div className="bg-blue-500 w-full h-full rounded-3xl flex items-center justify-center">
                        </div>
                    </div>
                </div> */}


                <div class="w-full h-full bg-blue-200 border rounded-3xl mx-auto relative">
                    <div class="absolute top-0 left-0 w-[40%] rounded-3xl h-full bg-blue-500 p-4">
                        Your Result
                    </div>
                    <div class="ml-[40%] h-full rounded-3xl bg-gray-100 p-4">
                        Summary
                    </div>
                </div>

            </div>
        </ div>
    );
}

export default Summary;



{/* <div class="w-96 h-64 bg-blue-200 mx-auto relative">
  <div class="absolute top-0 left-0 w-[40%] h-full bg-green-300 p-4">
    Inner box at start
  </div>
  <div class="ml-[40%] h-full bg-gray-100 p-4">
    Rest of outer content
  </div>
</div> */}