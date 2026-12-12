import React from "react";
import "./Table.css"

type tableProps={
    infoHeader:string[]|undefined;
    dataValue:any[];
}


export const Table = (props:tableProps) => {
return (
    props.infoHeader === undefined ? (<></>) :
    <table className="table">
            <tr className="tableHeader">
                {
                    props.infoHeader?.map((topic: string) => (
                        topic === "Ordem"?(<></>):
                        <th className="headerValue" key={topic}>
                            {topic}
                        </th>
                    ))
                }
            </tr>
            {
                props.dataValue.map((value) => (
                    <tr>
                        {
                            props.infoHeader?.map((topic: string) => (
                                (topic === "Ordem")?(<></>):
                                <td>
                                    {value[topic]}
                                </td>
                            ))
                        }
                    </tr>
                ))
            }
    </table>
)}