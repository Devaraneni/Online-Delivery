//import React from "react";
function Javascipt()
{
    function x()
            {
                const template=[{templateid:3,templatename:"xyz",optionGrouptype:"processor",sortVariants:[{
                key:"abc",displayName:"abc"}]},{templateid:2,templatename:"keyboardname",optionGrouptype:"keyboard",sortVariants:[{
                key:"chip",displayName:"chip"}]},{templateid:1,templatename:"keyboardarray",optionGrouptype:"keyboard",sortVariants:[{
                key:"cpu",displayName:"cpu"}]}];
                const grouptemplate={};
                template.forEach(option =>{
                    const {optionGrouptype}=option;
                    if(!grouptemplate[optionGrouptype])
                    {
                        grouptemplate[optionGrouptype]=optionGrouptype;
                        const template1=[]
                    }
                })
                console.log("template:",rouptemplate);
            }
    x();
   
    


    // function detect()
    // {
    //     counter=counter+1;
    //     document.write("</br>","inside counter:",counter);
    // }
    //document.write("</br>","-----------------");

   
      

    // return(
    //     <div>
    //         {/* <button>ADD</button> */}
    //         {/* <button onClick={variables}>sub</button> */}
    //         {/* <p id="demo"></p> */}  
    //         <button onClick={display()}>counter</button>
    //     </div>
    // )
}

export default Javascipt;