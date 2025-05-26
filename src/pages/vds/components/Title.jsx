import React from "react";

function Title({text,className}) {
  return <h3 className={`${className} leading-[100%] font-semibold lg:text-[50px] lg:mb-10 text-2xl mb-10 `}>{text}</h3>;
}

export default Title;
